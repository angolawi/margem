import type {
  CurvePoint,
  CurveSpec,
  KpiSpec,
  ModelEvaluateOptions,
  ModelParams,
  PointMarkerSpec,
  ShadedAreaSpec,
  SimulationModel,
  SimulationState,
} from '../types';
import { formatBRL, formatNum, round2 } from './supplyDemand';

/**
 * Natural Monopoly & Regulatory Models simulator (Lesson #20 — Items 3.1 to 3.4).
 *
 * Inverse Demand: P(Q) = 100 - Q
 * Cost function with subadditivity (high sunk fixed cost CF, constant unit cost c_eff):
 *   CT(Q) = fixedCost + c_eff * Q
 *   CMe(Q) = fixedCost / Q + c_eff   (strictly decreasing hyperbola > CMg)
 *
 * Regimes (`regime`):
 *   0 = Monopólio Livre (não regulado): RMg = CMg => Q = (100 - c)/2 = 40, P = 60, DWL = 800
 *   1 = First-Best (Tarifação P = CMg): P = 20, Q = 80, DWL = 0, Deficit = -CF (-700, requires subsidy!)
 *   2 = Custo do Serviço / TIR (P = CMe + averchJohnsonPadding): zero deficit, weak cost incentive
 *       At CF = 700, c = 20, padding = 0: Q^2 - 80Q + 700 = 0 => Q = 70, P = 30, Profit = 0, DWL = 50!
 *   3 = Regulação por Incentivos — Price-Cap (RPI - X):
 *       Regulator sets ceiling P_cap = 30 - xFactor, while high-powered incentive induces
 *       firm cost reduction `efficiencyGain` (lowering CMg from 20 to 20 - efficiencyGain).
 */
export interface NaturalMonopolyRegulationParams extends ModelParams {
  /** 0 = Livre, 1 = First-Best (P=CMg), 2 = TIR/Custo Serviço (P=CMe), 3 = Price-Cap (RPI-X) */
  regime: number;
  fixedCost: number;
  baseMc: number;
  /** Averch-Johnson / gold-plating unit cost padding under TIR (regime 2) */
  averchJohnsonPadding: number;
  /** Productivity X-factor tariff reduction under Price-Cap (regime 3, R$) */
  xFactor: number;
  /** Endogenous cost-reduction effort under Price-Cap high-powered incentives (regime 3, R$) */
  efficiencyGain: number;
}

export const DEFAULT_NATURAL_MONOPOLY_PARAMS: NaturalMonopolyRegulationParams = {
  regime: 0,
  fixedCost: 700,
  baseMc: 20,
  averchJohnsonPadding: 0,
  xFactor: 4,
  efficiencyGain: 5,
};

export interface NaturalMonopolyMetrics {
  regimeCode: 0 | 1 | 2 | 3;
  regimeName: string;
  effectiveMc: number;
  price: number;
  quantity: number;
  avgCost: number;
  profit: number;
  cs: number;
  dwl: number;
  qFirstBest: number;
}

const X_MIN = 0;
const X_MAX = 100;
const Y_MIN = 0;
const Y_MAX = 105;

export function solveNaturalMonopolyRegulation(
  raw: NaturalMonopolyRegulationParams,
): NaturalMonopolyMetrics {
  const p = { ...DEFAULT_NATURAL_MONOPOLY_PARAMS, ...raw };
  const rRaw = Math.round(p.regime);
  const regimeCode: 0 | 1 | 2 | 3 = rRaw <= 0 ? 0 : rRaw === 1 ? 1 : rRaw === 2 ? 2 : 3;

  const effectiveMc =
    regimeCode === 2
      ? p.baseMc + Math.max(0, p.averchJohnsonPadding)
      : regimeCode === 3
        ? Math.max(4, p.baseMc - Math.max(0, p.efficiencyGain))
        : p.baseMc;

  const qFirstBest = Math.max(1, 100 - effectiveMc);

  let quantity = 40;
  let price = 60;
  let regimeName = 'Monopólio Sem Regulação';

  if (regimeCode === 0) {
    // Unregulated monopoly: 100 - 2Q = effectiveMc
    quantity = Math.max(1, (100 - effectiveMc) / 2);
    price = 100 - quantity;
    regimeName = 'Monopólio Livre';
  } else if (regimeCode === 1) {
    // First-Best marginal cost pricing: P = CMg
    price = effectiveMc;
    quantity = Math.max(1, 100 - price);
    regimeName = 'First-Best (P = CMg)';
  } else if (regimeCode === 2) {
    // Rate-of-Return / Cost-of-Service: P = CMe => 100 - Q = CF/Q + effectiveMc => Q^2 - (100 - c)Q + CF = 0
    const B = 100 - effectiveMc;
    const disc = B * B - 4 * p.fixedCost;
    if (disc >= 0) {
      quantity = (B + Math.sqrt(disc)) / 2;
    } else {
      quantity = B / 2;
    }
    price = 100 - quantity;
    regimeName = p.averchJohnsonPadding > 0 ? 'TIR (c/ Averch-Johnson)' : 'Custo do Serviço (TIR)';
  } else {
    // Price-Cap (RPI - X): baseline CMe tariff (30 at CF=700, c=20) reduced by X-factor
    const baseB = 100 - p.baseMc;
    const baseDisc = Math.max(0, baseB * baseB - 4 * p.fixedCost);
    const qBaseTir = (baseB + Math.sqrt(baseDisc)) / 2;
    const pBaseTir = 100 - qBaseTir;
    price = Math.max(effectiveMc, pBaseTir - p.xFactor);
    quantity = Math.max(1, 100 - price);
    regimeName = 'Price-Cap (IPCA − X)';
  }

  const avgCost = p.fixedCost / quantity + effectiveMc;
  const profit = (price - avgCost) * quantity;
  const cs = 0.5 * Math.max(0, 100 - price) * quantity;
  const dwl =
    quantity < qFirstBest ? 0.5 * Math.max(0, price - effectiveMc) * (qFirstBest - quantity) : 0;

  return {
    regimeCode,
    regimeName,
    effectiveMc: round2(effectiveMc),
    price: round2(price),
    quantity: round2(quantity),
    avgCost: round2(avgCost),
    profit: round2(profit),
    cs: round2(cs),
    dwl: round2(dwl),
    qFirstBest: round2(qFirstBest),
  };
}

export const naturalMonopolyRegulationModel: SimulationModel<NaturalMonopolyRegulationParams> = {
  id: 'natural-monopoly-regulation',
  name: 'Regulação de Monopólio Natural (TIR vs. Price-Cap)',
  defaultParams: DEFAULT_NATURAL_MONOPOLY_PARAMS,

  evaluate(
    rawParams: NaturalMonopolyRegulationParams,
    options: ModelEvaluateOptions = {},
  ): SimulationState {
    const p = { ...DEFAULT_NATURAL_MONOPOLY_PARAMS, ...rawParams };
    const { showDemand = true, showSupply = true, showEquilibrium = true, showSurplus = true, visibleKpis } = options;

    const m = solveNaturalMonopolyRegulation(p);
    const curves: CurveSpec[] = [];
    const areas: ShadedAreaSpec[] = [];
    const markers: PointMarkerSpec[] = [];

    if (showDemand) {
      curves.push(
        {
          id: 'demand',
          label: 'D',
          role: 'demand',
          points: [
            { x: 0, y: 100 },
            { x: 100, y: 0 },
          ],
          labelPoint: { x: 88, y: 12 },
        },
        {
          id: 'mr',
          label: 'RMg',
          role: 'reference',
          dashed: true,
          points: [
            { x: 0, y: 100 },
            { x: 50, y: 0 },
          ],
          labelPoint: { x: 42, y: 16 },
        },
      );
    }

    if (showSupply) {
      // Smooth hyperbolic Average Cost curve CMe(Q) = CF/Q + effectiveMc
      const acPoints: CurvePoint[] = [];
      for (let q = 8; q <= 96; q += 3) {
        const ac = p.fixedCost / q + m.effectiveMc;
        if (ac <= Y_MAX) {
          acPoints.push({ x: q, y: round2(ac) });
        }
      }
      if (acPoints.length >= 2) {
        curves.push({
          id: 'ac',
          label: 'CMe',
          role: 'trade',
          points: acPoints,
          labelPoint: acPoints[Math.min(acPoints.length - 1, Math.floor(acPoints.length * 0.78))],
        });
      }

      curves.push({
        id: 'mc',
        label: 'CMg',
        role: 'supply',
        points: [
          { x: 0, y: m.effectiveMc },
          { x: 100, y: m.effectiveMc },
        ],
        labelPoint: { x: 88, y: m.effectiveMc },
      });
    }

    if (showSurplus) {
      areas.push({
        id: 'cs',
        label: 'EC',
        role: 'cs',
        polygon: [
          { x: 0, y: 100 },
          { x: m.quantity, y: m.price },
          { x: 0, y: m.price },
        ],
      });

      if (Math.abs(m.profit) > 5) {
        areas.push({
          id: 'profit-or-deficit',
          label: m.profit >= 0 ? 'Lucro' : 'Déficit (Subsídio)',
          role: m.profit >= 0 ? 'ps' : 'shortage',
          polygon: [
            { x: 0, y: Math.max(m.price, m.avgCost) },
            { x: m.quantity, y: Math.max(m.price, m.avgCost) },
            { x: m.quantity, y: Math.min(m.price, m.avgCost) },
            { x: 0, y: Math.min(m.price, m.avgCost) },
          ],
        });
      }

      if (m.dwl > 1) {
        areas.push({
          id: 'dwl',
          label: 'Peso Morto',
          role: 'dwl',
          polygon: [
            { x: m.quantity, y: m.price },
            { x: m.qFirstBest, y: m.effectiveMc },
            { x: m.quantity, y: m.effectiveMc },
          ],
        });
      }
    }

    if (showEquilibrium) {
      markers.push({
        id: 'eq-reg',
        x: m.quantity,
        y: m.price,
        label:
          m.regimeCode === 0
            ? 'Em'
            : m.regimeCode === 1
              ? 'First-Best'
              : m.regimeCode === 2
                ? 'TIR (P=CMe)'
                : 'Price-Cap',
        role: m.regimeCode === 0 ? 'danger' : m.regimeCode === 3 ? 'equilibrium' : 'warn',
        showGuides: true,
      });
    }

    const allKpis: KpiSpec[] = [
      {
        id: 'regime',
        label: 'MODELO REGULATÓRIO',
        value: m.regimeCode,
        formatted: m.regimeName,
        deltaFormat: 'none',
        tone: m.regimeCode === 3 ? 'positive' : m.regimeCode === 0 ? 'danger' : 'warning',
      },
      {
        id: 'price',
        label: 'TARIFA (P)',
        value: m.price,
        formatted: formatBRL(m.price),
        deltaFormat: 'brl',
        tone: m.price <= 30 ? 'positive' : 'warning',
      },
      {
        id: 'avgCost',
        label: 'CUSTO MÉDIO (CMe)',
        value: m.avgCost,
        formatted: formatBRL(m.avgCost),
        deltaFormat: 'brl',
        tone: 'neutral',
      },
      {
        id: 'profit',
        label: 'RESULTADO DA FIRMA',
        value: m.profit,
        formatted: `R$ ${formatNum(m.profit)} mil`,
        deltaFormat: 'brl-mil',
        tone: m.profit < -1 ? 'danger' : 'supply',
      },
      {
        id: 'dwl',
        label: 'PESO MORTO',
        value: m.dwl,
        formatted: `R$ ${formatNum(m.dwl)} mil`,
        deltaFormat: 'brl-mil',
        tone: m.dwl <= 55 ? 'positive' : 'danger',
      },
    ];

    const kpis = visibleKpis ? allKpis.filter((k) => visibleKpis.includes(k.id)) : allKpis;

    return {
      xAxis: { label: 'Quantidade atendida (mil conexões)', min: X_MIN, max: X_MAX, unit: 'mil', step: 20 },
      yAxis: { label: 'Tarifa e Custos (R$ / conexão)', min: Y_MIN, max: Y_MAX, unit: 'R$', step: 20 },
      curves,
      areas,
      markers,
      bands: [],
      equilibrium: { x: m.quantity, y: m.price },
      kpis,
      formulaLines: [
        `CMe(Q) = ${formatNum(p.fixedCost)}/Q + ${formatBRL(m.effectiveMc)}  (Subaditividade: CMe > CMg)`,
        `${m.regimeName}: Tarifa = ${formatBRL(m.price)}  |  Q = ${formatNum(m.quantity, 1)} mil`,
        m.profit < -1
          ? `Déficit de R$ ${formatNum(Math.abs(m.profit))} mil exige subsídio do Tesouro para manter a concessionária`
          : `Resultado = R$ ${formatNum(m.profit)} mil  |  Peso Morto = R$ ${formatNum(m.dwl)} mil`,
      ],
      flows: {
        moneyIntensity: Math.min(1, Math.max(0.25, m.price / 70)),
        goodsIntensity: Math.min(1, Math.max(0.25, m.quantity / 85)),
        status: m.profit < -1 ? 'shortage' : 'balanced',
        caption:
          m.regimeCode === 0
            ? 'Sem agência reguladora, o monopólio natural restringe o acesso e extrai renda extraordinária.'
            : m.regimeCode === 1
              ? 'First-Best elimina o peso morto, mas não cobre o custo fixo da rede sem subsídio público.'
              : m.regimeCode === 2
                ? 'TIR garante equilíbrio financeiro (P = CMe), mas reduz o incentivo à eficiência e induz sobrecapitalização (Averch-Johnson).'
                : 'Price-Cap (IPCA − X) descola tarifa do custo realizado: incentiva corte de custos e repassa ganhos via Fator X.',
        labels: {
          leftActor: 'Usuários / Agência',
          rightActor: 'Concessionária',
          topFlow: 'Tarifa Regulada',
          bottomFlow: 'Serviço de Rede',
        },
      },
    };
  },
};

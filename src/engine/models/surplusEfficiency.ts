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
 * Surplus & Allocative Efficiency model (Lesson #04 — Item 1.1).
 *
 * Inverse Demand (Marginal Social Benefit / WTP): P_d(Q) = demandChoke - demandSlope * Q
 * Inverse Supply (Marginal Cost):                 P_s(Q) = supplyMin + supplySlope * Q
 *
 * Defaults:
 *   P_d(Q) = 60 - 0.5Q
 *   P_s(Q) = 10 + 0.5Q
 *   Competitive equilibrium: Q* = 50, P* = R$ 35
 *   CS = 0.5 * (60 - 35) * 50 = 625 | PS = 0.5 * (35 - 10) * 50 = 625 | Total = 1250
 */
export interface SurplusEfficiencyParams extends ModelParams {
  demandChoke: number;
  demandSlope: number;
  supplyMin: number;
  supplySlope: number;
  /** Per-unit tax wedge (R$/unid, >= 0) */
  unitTax: number;
  /** Binding price ceiling if > 0 and below P* */
  priceCap: number;
}

export const DEFAULT_SURPLUS_EFFICIENCY_PARAMS: SurplusEfficiencyParams = {
  demandChoke: 60,
  demandSlope: 0.5,
  supplyMin: 10,
  supplySlope: 0.5,
  unitTax: 0,
  priceCap: 0,
};

export interface SurplusEfficiencyMetrics {
  qFree: number;
  pFree: number;
  qTraded: number;
  pBuyer: number;
  pSeller: number;
  cs: number;
  ps: number;
  taxRevenue: number;
  totalWelfare: number;
  maxWelfare: number;
  dwl: number;
  shortage: number;
}

const X_MIN = 0;
const X_MAX = 100;
const Y_MIN = 0;
const Y_MAX = 70;

export function solveSurplusEfficiency(raw: SurplusEfficiencyParams): SurplusEfficiencyMetrics {
  const p = { ...DEFAULT_SURPLUS_EFFICIENCY_PARAMS, ...raw };
  const denom = Math.max(0.01, p.demandSlope + p.supplySlope);
  const qFree = Math.max(0, (p.demandChoke - p.supplyMin) / denom);
  const pFree = p.demandChoke - p.demandSlope * qFree;
  const maxWelfare = 0.5 * Math.max(0, p.demandChoke - p.supplyMin) * qFree;

  let qTraded = qFree;
  let pBuyer = pFree;
  let pSeller = pFree;
  let taxRevenue = 0;
  let shortage = 0;

  if (p.unitTax > 0) {
    qTraded = Math.max(0, (p.demandChoke - p.supplyMin - p.unitTax) / denom);
    pBuyer = p.demandChoke - p.demandSlope * qTraded;
    pSeller = p.supplyMin + p.supplySlope * qTraded;
    taxRevenue = p.unitTax * qTraded;
  } else if (p.priceCap > 0 && p.priceCap < pFree) {
    const qsCap = Math.max(0, (p.priceCap - p.supplyMin) / Math.max(0.01, p.supplySlope));
    const qdCap = Math.max(0, (p.demandChoke - p.priceCap) / Math.max(0.01, p.demandSlope));
    qTraded = Math.min(qsCap, qdCap);
    pBuyer = p.priceCap;
    pSeller = p.priceCap;
    shortage = Math.max(0, qdCap - qsCap);
  }

  // Under a binding price cap without rationing waste, max possible CS at Q_traded is trapezoid under demand above P_cap
  const wtpAtTraded = p.demandChoke - p.demandSlope * qTraded;
  const costAtTraded = p.supplyMin + p.supplySlope * qTraded;

  const cs =
    0.5 * Math.max(0, p.demandChoke - wtpAtTraded) * qTraded +
    Math.max(0, wtpAtTraded - pBuyer) * qTraded;
  const ps =
    0.5 * Math.max(0, costAtTraded - p.supplyMin) * qTraded +
    Math.max(0, pSeller - costAtTraded) * qTraded;

  const totalWelfare = cs + ps + taxRevenue;
  const dwl = Math.max(0, maxWelfare - totalWelfare);

  return {
    qFree: round2(qFree),
    pFree: round2(pFree),
    qTraded: round2(qTraded),
    pBuyer: round2(pBuyer),
    pSeller: round2(pSeller),
    cs: round2(cs),
    ps: round2(ps),
    taxRevenue: round2(taxRevenue),
    totalWelfare: round2(totalWelfare),
    maxWelfare: round2(maxWelfare),
    dwl: round2(dwl),
    shortage: round2(shortage),
  };
}

export const surplusEfficiencyModel: SimulationModel<SurplusEfficiencyParams> = {
  id: 'surplus-efficiency',
  name: 'Excedente e Eficiência Alocativa',
  defaultParams: DEFAULT_SURPLUS_EFFICIENCY_PARAMS,

  evaluate(
    rawParams: SurplusEfficiencyParams,
    options: ModelEvaluateOptions = {},
  ): SimulationState {
    const p = { ...DEFAULT_SURPLUS_EFFICIENCY_PARAMS, ...rawParams };
    const {
      showDemand = true,
      showSupply = true,
      showEquilibrium = true,
      showSurplus = true,
      visibleKpis,
      demandLabel = 'D (BMg)',
      supplyLabel = 'O (CMg)',
      equilibriumLabel = 'E*',
    } = options;

    const m = solveSurplusEfficiency(p);
    const curves: CurveSpec[] = [];
    const areas: ShadedAreaSpec[] = [];
    const markers: PointMarkerSpec[] = [];

    const qMaxDemand = Math.min(X_MAX, p.demandChoke / Math.max(0.01, p.demandSlope));
    if (showDemand) {
      const pts: CurvePoint[] = [
        { x: 0, y: Math.min(Y_MAX, p.demandChoke) },
        { x: round2(qMaxDemand), y: round2(Math.max(0, p.demandChoke - p.demandSlope * qMaxDemand)) },
      ];
      curves.push({
        id: 'demand',
        label: demandLabel,
        role: 'demand',
        points: pts,
        labelPoint: pts[1],
      });
    }

    if (showSupply) {
      const qEnd = Math.min(X_MAX, (Y_MAX - p.supplyMin) / Math.max(0.01, p.supplySlope));
      const pts: CurvePoint[] = [
        { x: 0, y: p.supplyMin },
        { x: round2(qEnd), y: round2(p.supplyMin + p.supplySlope * qEnd) },
      ];
      curves.push({
        id: 'supply',
        label: supplyLabel,
        role: 'supply',
        points: pts,
        labelPoint: pts[1],
      });

      if (p.unitTax > 0) {
        const sTaxMin = p.supplyMin + p.unitTax;
        if (sTaxMin < Y_MAX) {
          const qTaxEnd = Math.min(X_MAX, (Y_MAX - sTaxMin) / Math.max(0.01, p.supplySlope));
          const taxPts: CurvePoint[] = [
            { x: 0, y: sTaxMin },
            { x: round2(qTaxEnd), y: round2(sTaxMin + p.supplySlope * qTaxEnd) },
          ];
          curves.push({
            id: 'supply-tax',
            label: 'CMg + t',
            role: 'trade',
            dashed: true,
            points: taxPts,
            labelPoint: taxPts[1],
          });
        }
      }
    }

    if (p.priceCap > 0 && p.priceCap < m.pFree) {
      curves.push({
        id: 'price-cap',
        label: `Teto ${formatBRL(p.priceCap)}`,
        role: 'reference',
        dashed: true,
        points: [
          { x: 0, y: p.priceCap },
          { x: X_MAX, y: p.priceCap },
        ],
        labelPoint: { x: 82, y: p.priceCap },
      });
    }

    const wtpQ = round2(p.demandChoke - p.demandSlope * m.qTraded);
    const mcQ = round2(p.supplyMin + p.supplySlope * m.qTraded);

    if (showSurplus && showDemand && showSupply && m.qTraded > 0) {
      areas.push({
        id: 'cs',
        label: 'EC',
        role: 'cs',
        polygon:
          wtpQ > m.pBuyer
            ? [
                { x: 0, y: Math.min(Y_MAX, p.demandChoke) },
                { x: m.qTraded, y: wtpQ },
                { x: m.qTraded, y: m.pBuyer },
                { x: 0, y: m.pBuyer },
              ]
            : [
                { x: 0, y: Math.min(Y_MAX, p.demandChoke) },
                { x: m.qTraded, y: m.pBuyer },
                { x: 0, y: m.pBuyer },
              ],
      });

      areas.push({
        id: 'ps',
        label: 'EP',
        role: 'ps',
        polygon:
          m.pSeller > mcQ
            ? [
                { x: 0, y: m.pSeller },
                { x: m.qTraded, y: m.pSeller },
                { x: m.qTraded, y: mcQ },
                { x: 0, y: p.supplyMin },
              ]
            : [
                { x: 0, y: m.pSeller },
                { x: m.qTraded, y: m.pSeller },
                { x: 0, y: p.supplyMin },
              ],
      });

      if (m.taxRevenue > 0) {
        areas.push({
          id: 'tax-rev',
          label: 'Tributo',
          role: 'revenue',
          polygon: [
            { x: 0, y: m.pBuyer },
            { x: m.qTraded, y: m.pBuyer },
            { x: m.qTraded, y: m.pSeller },
            { x: 0, y: m.pSeller },
          ],
        });
      }
    }

    if (showSurplus && m.dwl > 0.1 && m.qTraded < m.qFree) {
      areas.push({
        id: 'dwl',
        label: 'Peso Morto',
        role: 'dwl',
        polygon: [
          { x: m.qTraded, y: wtpQ },
          { x: m.qFree, y: m.pFree },
          { x: m.qTraded, y: mcQ },
        ],
      });
    }

    if (showEquilibrium && showDemand && showSupply) {
      if (m.qTraded < m.qFree) {
        markers.push(
          {
            id: 'eq-free',
            x: m.qFree,
            y: m.pFree,
            label: 'E*',
            role: 'ghost',
            showGuides: false,
          },
          {
            id: 'eq-active',
            x: m.qTraded,
            y: m.pBuyer,
            label: p.unitTax > 0 ? 'Pc' : 'Teto',
            role: 'danger',
            showGuides: true,
          },
        );
      } else {
        markers.push({
          id: 'eq',
          x: m.qFree,
          y: m.pFree,
          label: equilibriumLabel,
          role: 'equilibrium',
          showGuides: true,
        });
      }
    }

    const allKpis: KpiSpec[] = [
      {
        id: 'price',
        label: p.unitTax > 0 ? 'PREÇO COMPRADOR' : 'PREÇO (P)',
        value: m.pBuyer,
        formatted: formatBRL(m.pBuyer),
        deltaFormat: 'brl',
        tone: m.dwl > 0 ? 'warning' : 'positive',
      },
      {
        id: 'quantity',
        label: 'QUANTIDADE (Q)',
        value: m.qTraded,
        formatted: `${formatNum(m.qTraded)} mil`,
        deltaFormat: 'mil',
        tone: 'neutral',
      },
      {
        id: 'cs',
        label: 'EXC. CONSUMIDOR',
        value: m.cs,
        formatted: `R$ ${formatNum(m.cs)} mil`,
        deltaFormat: 'brl-mil',
        tone: 'demand',
      },
      {
        id: 'ps',
        label: 'EXC. PRODUTOR',
        value: m.ps,
        formatted: `R$ ${formatNum(m.ps)} mil`,
        deltaFormat: 'brl-mil',
        tone: 'supply',
      },
      {
        id: 'welfare',
        label: 'BEM-ESTAR TOTAL',
        value: m.totalWelfare,
        formatted: `R$ ${formatNum(m.totalWelfare)} mil`,
        deltaFormat: 'brl-mil',
        tone: m.dwl === 0 ? 'positive' : 'warning',
      },
      {
        id: 'dwl',
        label: 'PESO MORTO',
        value: m.dwl,
        formatted: `R$ ${formatNum(m.dwl)} mil`,
        deltaFormat: 'brl-mil',
        tone: m.dwl > 0 ? 'danger' : 'positive',
      },
    ];

    const kpis = visibleKpis ? allKpis.filter((k) => visibleKpis.includes(k.id)) : allKpis;

    return {
      xAxis: { label: 'Quantidade (mil unidades)', min: X_MIN, max: X_MAX, unit: 'mil', step: 20 },
      yAxis: { label: 'Preço / Benefício / Custo (R$)', min: Y_MIN, max: Y_MAX, unit: 'R$', step: 10 },
      curves,
      areas,
      markers,
      bands: [],
      equilibrium: { x: m.qTraded, y: m.pBuyer },
      kpis,
      formulaLines: [
        `BMg(Q) = ${formatNum(p.demandChoke)} − ${formatNum(p.demandSlope, 1)}Q`,
        `CMg(Q) = ${formatNum(p.supplyMin)} + ${formatNum(p.supplySlope, 1)}Q`,
        m.dwl === 0
          ? `Eficiência Alocativa (P = CMg): Bem-estar máximo = R$ ${formatNum(m.totalWelfare)} mil`
          : `Q = ${formatNum(m.qTraded)} < Q* = ${formatNum(m.qFree)}  ⇒  Peso Morto = R$ ${formatNum(m.dwl)} mil`,
      ],
      flows: {
        moneyIntensity: Math.min(1, Math.max(0.25, m.qTraded / 60)),
        goodsIntensity: Math.min(1, Math.max(0.25, m.qTraded / 60)),
        status: m.shortage > 0 ? 'shortage' : 'balanced',
        caption:
          m.dwl === 0
            ? 'Ótimo de Pareto: todas as trocas cujo benefício supera o custo marginal acontecem (Peso Morto = 0).'
            : `${formatNum(m.qFree - m.qTraded)} mil trocas mutuamente benéficas deixaram de ocorrer — gerando perda de peso morto.`,
      },
    };
  },
};

import type {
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
 * Market Failures & Pigouvian Intervention model (Lesson #09 — Item 1.3).
 *
 * Private Marginal Benefit (Demand): BMg_p(Q) = demandChoke - demandSlope * Q
 * Social Marginal Benefit:           BMg_s(Q) = BMg_p(Q) + externalBenefit
 * Private Marginal Cost (Supply):    CMg_p(Q) = supplyMin + supplySlope * Q
 * Social Marginal Cost:              CMg_s(Q) = CMg_p(Q) + externalCost
 *
 * Policy instrument `pigouTax`:
 *   > 0 = Pigouvian tax on negative externality (shifts effective private cost to CMg_p + t)
 *   < 0 = Pigouvian subsidy on positive externality / semi-public good (lowers effective cost by |t|)
 *
 * Defaults:
 *   BMg_p = 90 - Q, CMg_p = 10 + Q, externalCost = 20, externalBenefit = 0, pigouTax = 0
 *   - Unregulated private equilibrium: Q_m = 40, P_m = 50
 *   - Social optimum (BMg_s = CMg_s):  Q*  = 30, Social Cost at Q_m = 70 vs BMg = 50 => DWL = 100
 *   - Optimal Pigouvian tax t* = 20:   Q_m = 30 = Q*, DWL = 0!
 */
export interface MarketFailuresParams extends ModelParams {
  demandChoke: number;
  demandSlope: number;
  supplyMin: number;
  supplySlope: number;
  externalCost: number;
  externalBenefit: number;
  /** + = imposto pigouviano (R$/unid); - = subsídio pigouviano (R$/unid) */
  pigouTax: number;
}

export const DEFAULT_MARKET_FAILURES_PARAMS: MarketFailuresParams = {
  demandChoke: 90,
  demandSlope: 1,
  supplyMin: 10,
  supplySlope: 1,
  externalCost: 20,
  externalBenefit: 0,
  pigouTax: 0,
};

export interface MarketFailuresMetrics {
  qMarket: number;
  pMarketBuyer: number;
  qSocial: number;
  vSocialAtOpt: number;
  optimalTax: number;
  dwl: number;
  externalTotal: number;
  fiscalBalance: number; // + tax collected, - subsidy paid
}

const X_MIN = 0;
const X_MAX = 100;
const Y_MIN = 0;
const Y_MAX = 110;

export function solveMarketFailures(raw: MarketFailuresParams): MarketFailuresMetrics {
  const p = { ...DEFAULT_MARKET_FAILURES_PARAMS, ...raw };
  const denom = Math.max(0.05, p.demandSlope + p.supplySlope);

  // Market solves: demandChoke - b*Q = supplyMin + d*Q + pigouTax
  const qMarket = Math.max(0, (p.demandChoke - p.supplyMin - p.pigouTax) / denom);
  const pMarketBuyer = Math.max(0, p.demandChoke - p.demandSlope * qMarket);

  // Social planner solves: (demandChoke + externalBenefit) - b*Q = (supplyMin + externalCost) + d*Q
  const qSocial = Math.max(
    0,
    (p.demandChoke + p.externalBenefit - (p.supplyMin + p.externalCost)) / denom,
  );
  const vSocialAtOpt = p.demandChoke + p.externalBenefit - p.demandSlope * qSocial;

  const optimalTax = p.externalCost - p.externalBenefit;

  // At qMarket, divergence between social cost and social benefit is:
  const bmgSocAtMarket = p.demandChoke + p.externalBenefit - p.demandSlope * qMarket;
  const cmgSocAtMarket = p.supplyMin + p.externalCost + p.supplySlope * qMarket;
  const gap = Math.abs(cmgSocAtMarket - bmgSocAtMarket);
  const dwl = 0.5 * gap * Math.abs(qMarket - qSocial);

  const externalTotal = (p.externalBenefit - p.externalCost) * qMarket;
  const fiscalBalance = p.pigouTax * qMarket;

  return {
    qMarket: round2(qMarket),
    pMarketBuyer: round2(pMarketBuyer),
    qSocial: round2(qSocial),
    vSocialAtOpt: round2(vSocialAtOpt),
    optimalTax: round2(optimalTax),
    dwl: round2(dwl),
    externalTotal: round2(externalTotal),
    fiscalBalance: round2(fiscalBalance),
  };
}

export const marketFailuresModel: SimulationModel<MarketFailuresParams> = {
  id: 'market-failures',
  name: 'Falhas de Mercado: Externalidades e Intervenção de Pigou',
  defaultParams: DEFAULT_MARKET_FAILURES_PARAMS,

  evaluate(
    rawParams: MarketFailuresParams,
    options: ModelEvaluateOptions = {},
  ): SimulationState {
    const p = { ...DEFAULT_MARKET_FAILURES_PARAMS, ...rawParams };
    const { showDemand = true, showSupply = true, showEquilibrium = true, showSurplus = true, visibleKpis } = options;

    const m = solveMarketFailures(p);
    const curves: CurveSpec[] = [];
    const areas: ShadedAreaSpec[] = [];
    const markers: PointMarkerSpec[] = [];

    if (showDemand) {
      const qMaxP = Math.min(X_MAX, p.demandChoke / p.demandSlope);
      curves.push({
        id: 'bmg-priv',
        label: 'D (BMg priv)',
        role: 'demand',
        points: [
          { x: 0, y: Math.min(Y_MAX, p.demandChoke) },
          { x: round2(qMaxP), y: round2(Math.max(0, p.demandChoke - p.demandSlope * qMaxP)) },
        ],
        labelPoint: { x: round2(qMaxP * 0.84), y: round2(Math.max(6, p.demandChoke - p.demandSlope * qMaxP * 0.84)) },
      });

      if (p.externalBenefit > 0.5) {
        const chokeSoc = p.demandChoke + p.externalBenefit;
        const qMaxS = Math.min(X_MAX, chokeSoc / p.demandSlope);
        curves.push({
          id: 'bmg-soc',
          label: 'BMg social',
          role: 'trade',
          dashed: true,
          points: [
            { x: 0, y: Math.min(Y_MAX, chokeSoc) },
            { x: round2(qMaxS), y: round2(Math.max(0, chokeSoc - p.demandSlope * qMaxS)) },
          ],
          labelPoint: { x: round2(qMaxS * 0.75), y: round2(Math.max(10, chokeSoc - p.demandSlope * qMaxS * 0.75)) },
        });
      }
    }

    if (showSupply) {
      const qEnd = Math.min(X_MAX, (Y_MAX - p.supplyMin) / p.supplySlope);
      curves.push({
        id: 'cmg-priv',
        label: 'O (CMg priv)',
        role: 'supply',
        points: [
          { x: 0, y: p.supplyMin },
          { x: round2(qEnd), y: round2(p.supplyMin + p.supplySlope * qEnd) },
        ],
        labelPoint: { x: round2(qEnd * 0.84), y: round2(p.supplyMin + p.supplySlope * qEnd * 0.84) },
      });

      if (p.externalCost > 0.5) {
        const minSoc = p.supplyMin + p.externalCost;
        const qEndSoc = Math.min(X_MAX, (Y_MAX - minSoc) / p.supplySlope);
        curves.push({
          id: 'cmg-soc',
          label: 'CMg social',
          role: 'trade',
          dashed: true,
          points: [
            { x: 0, y: minSoc },
            { x: round2(qEndSoc), y: round2(minSoc + p.supplySlope * qEndSoc) },
          ],
          labelPoint: { x: round2(qEndSoc * 0.78), y: round2(minSoc + p.supplySlope * qEndSoc * 0.78) },
        });
      }

      if (Math.abs(p.pigouTax) > 0.5) {
        const minTax = Math.max(0, p.supplyMin + p.pigouTax);
        const qEndTax = Math.min(X_MAX, (Y_MAX - minTax) / p.supplySlope);
        curves.push({
          id: 'cmg-policy',
          label: p.pigouTax > 0 ? 'CMg + Pigou' : 'CMg − Subsídio',
          role: 'reference',
          dashed: true,
          points: [
            { x: 0, y: minTax },
            { x: round2(qEndTax), y: round2(minTax + p.supplySlope * qEndTax) },
          ],
          labelPoint: { x: round2(qEndTax * 0.65), y: round2(minTax + p.supplySlope * qEndTax * 0.65) },
        });
      }
    }

    if (showSurplus && m.dwl > 0.5) {
      const bmgSocM = round2(p.demandChoke + p.externalBenefit - p.demandSlope * m.qMarket);
      const cmgSocM = round2(p.supplyMin + p.externalCost + p.supplySlope * m.qMarket);
      areas.push({
        id: 'dwl-ext',
        label: 'Peso Morto',
        role: 'dwl',
        polygon: [
          { x: m.qSocial, y: m.vSocialAtOpt },
          { x: m.qMarket, y: cmgSocM },
          { x: m.qMarket, y: bmgSocM },
        ],
      });
    }

    if (showEquilibrium) {
      markers.push({
        id: 'opt-social',
        x: m.qSocial,
        y: m.vSocialAtOpt,
        label: 'Ótimo (Q*)',
        role: 'equilibrium',
        showGuides: Math.abs(m.qMarket - m.qSocial) < 0.5,
      });

      if (Math.abs(m.qMarket - m.qSocial) >= 0.5) {
        markers.push({
          id: 'eq-market',
          x: m.qMarket,
          y: m.pMarketBuyer,
          label: `Qm (${formatNum(m.qMarket)})`,
          role: 'danger',
          showGuides: true,
        });
      }
    }

    const allKpis: KpiSpec[] = [
      {
        id: 'qMarket',
        label: 'Q DE MERCADO',
        value: m.qMarket,
        formatted: `${formatNum(m.qMarket)} mil`,
        deltaFormat: 'mil',
        tone: Math.abs(m.qMarket - m.qSocial) < 0.5 ? 'positive' : 'warning',
      },
      {
        id: 'qSocial',
        label: 'Q SOCIALMENTE ÓTIMA',
        value: m.qSocial,
        formatted: `${formatNum(m.qSocial)} mil`,
        deltaFormat: 'mil',
        tone: 'positive',
      },
      {
        id: 'price',
        label: 'PREÇO AO CONSUMIDOR',
        value: m.pMarketBuyer,
        formatted: formatBRL(m.pMarketBuyer),
        deltaFormat: 'brl',
        tone: 'neutral',
      },
      {
        id: 'pigou',
        label: p.pigouTax >= 0 ? 'TRIBUTO PIGOU' : 'SUBSÍDIO PIGOU',
        value: p.pigouTax,
        formatted: formatBRL(Math.abs(p.pigouTax)),
        deltaFormat: 'brl',
        tone: Math.abs(p.pigouTax - m.optimalTax) < 0.5 ? 'positive' : 'neutral',
      },
      {
        id: 'dwl',
        label: 'PESO MORTO SOCIAL',
        value: m.dwl,
        formatted: `R$ ${formatNum(m.dwl)} mil`,
        deltaFormat: 'brl-mil',
        tone: m.dwl < 0.5 ? 'positive' : 'danger',
      },
    ];

    const kpis = visibleKpis ? allKpis.filter((k) => visibleKpis.includes(k.id)) : allKpis;

    return {
      xAxis: { label: 'Quantidade (mil unidades)', min: X_MIN, max: X_MAX, unit: 'mil', step: 20 },
      yAxis: { label: 'Benefício e Custo Marginal (R$)', min: Y_MIN, max: Y_MAX, unit: 'R$', step: 20 },
      curves,
      areas,
      markers,
      bands: [],
      equilibrium: { x: m.qMarket, y: m.pMarketBuyer },
      kpis,
      formulaLines: [
        `CMg_social = CMg_priv + ${formatBRL(p.externalCost)}  |  BMg_social = BMg_priv + ${formatBRL(p.externalBenefit)}`,
        `Pigou ótimo t* = ${formatBRL(m.optimalTax)}  (atual: ${formatBRL(p.pigouTax)})`,
        m.dwl < 0.5
          ? `Externalidade internalizada! Qm = Q* = ${formatNum(m.qSocial)} mil (Peso Morto = 0)`
          : m.qMarket > m.qSocial
            ? `Sobreprodução de ${formatNum(m.qMarket - m.qSocial)} mil unidades ⇒ Peso Morto = R$ ${formatNum(m.dwl)} mil`
            : `Subprovisão de ${formatNum(m.qSocial - m.qMarket)} mil unidades ⇒ Peso Morto = R$ ${formatNum(m.dwl)} mil`,
      ],
      flows: {
        moneyIntensity: Math.min(1, Math.max(0.25, m.pMarketBuyer / 80)),
        goodsIntensity: Math.min(1, Math.max(0.25, m.qMarket / 70)),
        status: m.dwl < 0.5 ? 'balanced' : m.qMarket > m.qSocial ? 'surplus' : 'shortage',
        caption:
          m.dwl < 0.5
            ? 'Preço corrige a falha de mercado: agentes privados passam a considerar o efeito gerado sobre terceiros.'
            : m.qMarket > m.qSocial
              ? 'Custo externo ignorado: mercado produz além do ótimo social e despeja custos em terceiros.'
              : 'Benefício externo ignorado (bem semipúblico/meritório): mercado entrega menos do que o ótimo social.',
        labels: {
          leftActor: 'Sociedade / Famílias',
          rightActor: 'Setor Produtivo',
          topFlow: 'Preço + Tributo/Subsídio',
          bottomFlow: 'Produção + Efeito Externo',
        },
      },
    };
  },
};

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
 * Elasticity & Total Revenue model — illustrative fuel market (gasoline / etanol in R$/L).
 *
 * Linear demand anchored around an initial point (Q0 = 50, P0 = 6.00):
 *   Q(P) = Q0 - slope * (P - P0)
 *
 *   Low slope  (e.g. slope = 2)  => inelastic (gasoline / medicine, few substitutes)
 *   Mid slope  (e.g. slope = 8)  => unit-elastic near P = 6
 *   High slope (e.g. slope = 18) => elastic (many substitutes, e.g. specific brand / flex fuel)
 */
export interface ElasticityParams extends ModelParams {
  /** Sensitivity |dQ/dP| (liters/day per R$ 1,00 change) */
  slope: number;
  /** Reference initial price (R$) */
  p1: number;
  /** New tested price (R$) */
  p2: number;
  /** Anchor quantity at p = 6.00 */
  anchorQ: number;
}

export const DEFAULT_ELASTICITY_PARAMS: ElasticityParams = {
  slope: 8,
  p1: 5,
  p2: 6,
  anchorQ: 50,
};

export type ElasticityClass = 'inelastica' | 'unitaria' | 'elastica' | 'perfeitamente-inelastica';

export interface ElasticityMetrics {
  p1: number;
  q1: number;
  p2: number;
  q2: number;
  /** Midpoint (arc) price elasticity of demand (usually <= 0) */
  arcElasticity: number;
  absElasticity: number;
  classification: ElasticityClass;
  pctChangeQ: number;
  pctChangeP: number;
  revenue1: number;
  revenue2: number;
  revenueDelta: number;
}

/** Pure midpoint (arc) elasticity helper */
export function midpointElasticity(q1: number, q2: number, x1: number, x2: number): number {
  const avgQ = (q1 + q2) / 2;
  const avgX = (x1 + x2) / 2;
  if (avgQ === 0 || avgX === 0 || x2 === x1) return 0;
  const pctQ = (q2 - q1) / avgQ;
  const pctX = (x2 - x1) / avgX;
  return pctQ / pctX;
}

/** Cross-price elasticity of demand for good A with respect to price of good B */
export function crossPriceElasticity(qa1: number, qa2: number, pb1: number, pb2: number): number {
  return round2(midpointElasticity(qa1, qa2, pb1, pb2));
}

/** Income elasticity of demand */
export function incomeElasticity(q1: number, q2: number, y1: number, y2: number): number {
  return round2(midpointElasticity(q1, q2, y1, y2));
}

export function demandQty(p: ElasticityParams, price: number): number {
  return Math.max(0, round2(p.anchorQ - p.slope * (price - 6)));
}

export function classifyElasticity(absE: number): ElasticityClass {
  if (absE < 0.01) return 'perfeitamente-inelastica';
  if (absE < 0.95) return 'inelastica';
  if (absE <= 1.05) return 'unitaria';
  return 'elastica';
}

export function solveElasticity(p: ElasticityParams): ElasticityMetrics {
  const q1 = demandQty(p, p.p1);
  const q2 = demandQty(p, p.p2);

  let rawE: number;
  if (Math.abs(p.p2 - p.p1) < 1e-4) {
    // Point elasticity at p1 when prices are equal
    rawE = q1 > 0 ? (-p.slope * p.p1) / q1 : 0;
  } else {
    rawE = midpointElasticity(q1, q2, p.p1, p.p2);
  }

  const avgQ = (q1 + q2) / 2 || 1;
  const avgP = (p.p1 + p.p2) / 2 || 1;
  const pctChangeQ = round2(((q2 - q1) / avgQ) * 100);
  const pctChangeP = round2(((p.p2 - p.p1) / avgP) * 100);
  const arcElasticity = round2(rawE);
  const absElasticity = round2(Math.abs(rawE));

  const revenue1 = round2(p.p1 * q1);
  const revenue2 = round2(p.p2 * q2);

  return {
    p1: round2(p.p1),
    q1,
    p2: round2(p.p2),
    q2,
    arcElasticity,
    absElasticity,
    classification: classifyElasticity(absElasticity),
    pctChangeQ,
    pctChangeP,
    revenue1,
    revenue2,
    revenueDelta: round2(revenue2 - revenue1),
  };
}

const CLASS_LABEL: Record<ElasticityClass, string> = {
  'perfeitamente-inelastica': 'Perf. inelástica',
  inelastica: 'Inelástica',
  unitaria: 'Unitária',
  elastica: 'Elástica',
};

export const elasticityModel: SimulationModel<ElasticityParams> = {
  id: 'elasticity',
  name: 'Elasticidade-Preço da Demanda',
  defaultParams: DEFAULT_ELASTICITY_PARAMS,

  evaluate(rawParams: ElasticityParams, options: ModelEvaluateOptions = {}): SimulationState {
    const p: ElasticityParams = { ...DEFAULT_ELASTICITY_PARAMS, ...rawParams };
    const { showRevenue = true, visibleKpis } = options;
    const m = solveElasticity(p);

    const X_MAX = 100;
    const Y_MAX = 12;

    // Build visible line endpoints of Q(P) = anchorQ - slope*(P - 6)
    const pts: Array<{ x: number; y: number }> = [];
    if (p.slope <= 0.01) {
      pts.push({ x: p.anchorQ, y: 0 }, { x: p.anchorQ, y: Y_MAX });
    } else {
      const candidates = [
        { x: p.anchorQ - p.slope * (0 - 6), y: 0 },
        { x: p.anchorQ - p.slope * (Y_MAX - 6), y: Y_MAX },
        { x: 0, y: 6 + p.anchorQ / p.slope },
        { x: X_MAX, y: 6 + (p.anchorQ - X_MAX) / p.slope },
      ].filter((pt) => pt.x >= -0.01 && pt.x <= X_MAX + 0.01 && pt.y >= -0.01 && pt.y <= Y_MAX + 0.01);

      for (const c of candidates) {
        const cl = { x: round2(Math.min(X_MAX, Math.max(0, c.x))), y: round2(Math.min(Y_MAX, Math.max(0, c.y))) };
        if (!pts.some((u) => Math.hypot(u.x - cl.x, u.y - cl.y) < 0.05)) pts.push(cl);
      }
      pts.sort((a, b) => a.x - b.x || b.y - a.y);
    }

    const curves: CurveSpec[] =
      pts.length >= 2
        ? [
            {
              id: 'demand',
              label: 'D',
              role: 'demand',
              points: [pts[0]!, pts[pts.length - 1]!],
              labelPoint: pts[pts.length - 1]!,
            },
          ]
        : [];

    const areas: ShadedAreaSpec[] = [];
    if (showRevenue && m.q2 > 0) {
      areas.push({
        id: 'rev2',
        label: `RT = R$ ${formatNum(m.revenue2, 0)}`,
        role: 'revenue',
        polygon: [
          { x: 0, y: 0 },
          { x: Math.min(X_MAX, m.q2), y: 0 },
          { x: Math.min(X_MAX, m.q2), y: Math.min(Y_MAX, m.p2) },
          { x: 0, y: Math.min(Y_MAX, m.p2) },
        ],
      });
    }

    const markers: PointMarkerSpec[] = [
      {
        id: 'pt1',
        x: Math.min(X_MAX, m.q1),
        y: Math.min(Y_MAX, m.p1),
        label: `P₁`,
        role: 'ghost',
        showGuides: false,
      },
      {
        id: 'pt2',
        x: Math.min(X_MAX, m.q2),
        y: Math.min(Y_MAX, m.p2),
        label: `P₂`,
        role: 'equilibrium',
        showGuides: true,
      },
    ];

    const classTone: KpiSpec['tone'] =
      m.classification === 'elastica'
        ? 'supply'
        : m.classification === 'unitaria'
          ? 'positive'
          : 'demand';

    const allKpis: KpiSpec[] = [
      {
        id: 'ep',
        label: '|ELASTICIDADE|',
        value: m.absElasticity,
        formatted: formatNum(m.absElasticity, 2),
        tone: classTone,
        deltaFormat: 'none',
      },
      {
        id: 'class',
        label: 'TIPO',
        value: null,
        formatted: CLASS_LABEL[m.classification],
        tone: classTone,
        deltaFormat: 'none',
      },
      {
        id: 'pctP',
        label: 'VAR. PREÇO (ΔP%)',
        value: m.pctChangeP,
        formatted: `${m.pctChangeP > 0 ? '+' : ''}${formatNum(m.pctChangeP, 1)}%`,
        tone: 'neutral',
        deltaFormat: 'none',
      },
      {
        id: 'pctQ',
        label: 'VAR. QTD (ΔQ%)',
        value: m.pctChangeQ,
        formatted: `${m.pctChangeQ > 0 ? '+' : ''}${formatNum(m.pctChangeQ, 1)}%`,
        tone: m.absElasticity > 1 ? 'warning' : 'neutral',
        deltaFormat: 'none',
      },
      {
        id: 'revenue',
        label: 'RECEITA (P₂×Q₂)',
        value: m.revenue2,
        formatted: formatBRL(m.revenue2),
        tone: m.revenueDelta >= 0 ? 'positive' : 'danger',
        deltaFormat: 'brl',
        delta:
          Math.abs(m.revenueDelta) >= 0.05
            ? `${m.revenueDelta > 0 ? '+' : '−'}${formatBRL(Math.abs(m.revenueDelta))}`
            : null,
        deltaDirection: m.revenueDelta > 0 ? 'up' : m.revenueDelta < 0 ? 'down' : 'neutral',
      },
    ];

    const kpis = visibleKpis ? allKpis.filter((k) => visibleKpis.includes(k.id)) : allKpis;

    return {
      xAxis: { label: 'Quantidade (litros / semana)', min: 0, max: X_MAX, unit: 'L', step: 20 },
      yAxis: { label: 'Preço (R$ / litro)', min: 0, max: Y_MAX, unit: 'R$', step: 2 },
      curves,
      areas,
      markers,
      bands: [],
      equilibrium: { x: m.q2, y: m.p2 },
      kpis,
      formulaLines: [
        `Ep = (ΔQ / Q̄) ÷ (ΔP / P̄) = (${formatNum(m.pctChangeQ, 1)}%) ÷ (${formatNum(m.pctChangeP, 1)}%) = ${formatNum(m.arcElasticity, 2)}`,
        `RT₁ = ${formatBRL(m.p1)} × ${formatNum(m.q1)} = ${formatBRL(m.revenue1)}   |   RT₂ = ${formatBRL(m.p2)} × ${formatNum(m.q2)} = ${formatBRL(m.revenue2)}`,
      ],
      flows: {
        moneyIntensity: Math.min(1, Math.max(0.2, m.revenue2 / 450)),
        goodsIntensity: Math.min(1, Math.max(0.2, m.q2 / 90)),
        status: 'balanced',
        caption:
          m.absElasticity > 1
            ? 'Demanda elástica: o motorista reage forte (troca para etanol ou anda menos) e a receita cai se o preço subir.'
            : 'Demanda inelástica: o motorista corta pouco o consumo quando o preço sobe, então a receita total aumenta.',
        labels: {
          leftActor: 'Motoristas',
          rightActor: 'Postos',
          topFlow: 'R$ gasto (RT) →',
          bottomFlow: '← litros vendidos',
          balancedBadge: m.absElasticity > 1 ? 'Forte reação ao preço' : 'Pouca reação ao preço',
        },
      },
      legend: [
        { label: 'Demanda (D)', role: 'demand' },
        { label: 'Ponto inicial (P₁)', role: 'ghost' },
        { label: 'Novo ponto (P₂)', role: 'eq' },
        ...(showRevenue ? [{ label: 'Receita total (RT)', role: 'warn' as const }] : []),
      ],
    };
  },
};

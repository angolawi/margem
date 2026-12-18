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
import { formatNum, round2 } from './supplyDemand';

/**
 * Production Possibilities Frontier (PPF / FPP) model — illustrative small Brazilian economy
 * allocating scarce resources between Soja (X, mil t) and Máquinas (Y, unidades).
 *
 * Equation: (x / maxX)^c + (y / maxY)^c = 1
 *   c = 1.0  => linear PPF (constant opportunity cost = maxY / maxX)
 *   c = 1.8  => bowed-out concave PPF (increasing opportunity cost)
 */
export interface PpfParams extends ModelParams {
  maxX: number;
  maxY: number;
  /** Concavity exponent (>= 1). 1 = straight line, 2 = quarter-ellipse */
  curvature: number;
  /** Current X allocation ratio along the frontier (0..1) */
  allocRatio: number;
  /** Productivity multiplier (1 = base, 1.25 = +25% growth) */
  growth: number;
  /** Efficiency multiplier (1 = on frontier, < 1 = unemployed resources) */
  efficiency: number;
  /** Relative world price of 1 unit of X in terms of Y (for trade line) */
  tradePrice: number;
}

export const DEFAULT_PPF_PARAMS: PpfParams = {
  maxX: 80,
  maxY: 40,
  curvature: 1,
  allocRatio: 0.5,
  growth: 1,
  efficiency: 1,
  tradePrice: 0.8,
};

export interface PpfMetrics {
  capX: number;
  capY: number;
  x: number;
  y: number;
  /** Marginal opportunity cost of +1 unit of X (in units of Y sacrificed) */
  oppCostX: number;
  /** Marginal opportunity cost of +1 unit of Y (in units of X sacrificed) */
  oppCostY: number;
  status: 'efficient' | 'inefficient';
  /** Best consumption bundle via specialization + trade (exporting half of X) */
  tradePoint: { x: number; y: number } | null;
}

export function ppfYAtX(x: number, capX: number, capY: number, curvature: number): number {
  if (capX <= 0 || capY <= 0) return 0;
  const ratio = Math.min(1, Math.max(0, x / capX));
  const c = Math.max(1, curvature);
  const inner = Math.max(0, 1 - Math.pow(ratio, c));
  return capY * Math.pow(inner, 1 / c);
}

/** Instantaneous opportunity cost |dY/dX| at X */
export function marginalOppCostX(x: number, capX: number, capY: number, curvature: number): number {
  const c = Math.max(1, curvature);
  if (Math.abs(c - 1) < 1e-6) return capY / capX;
  const eps = capX * 0.005;
  const xClamped = Math.min(capX - eps, Math.max(eps, x));
  const y1 = ppfYAtX(xClamped - eps, capX, capY, c);
  const y2 = ppfYAtX(xClamped + eps, capX, capY, c);
  return Math.max(0, (y1 - y2) / (2 * eps));
}

export function solvePpf(p: PpfParams): PpfMetrics {
  const capX = round2(p.maxX * p.growth);
  const capY = round2(p.maxY * p.growth);
  const ratio = Math.min(1, Math.max(0, p.allocRatio));
  const eff = Math.min(1, Math.max(0.2, p.efficiency));
  const frontierX = capX * ratio;
  const frontierY = ppfYAtX(frontierX, capX, capY, p.curvature);

  const x = round2(frontierX * eff);
  const y = round2(frontierY * eff);
  const oppX = round2(marginalOppCostX(frontierX, capX, capY, p.curvature));
  const oppY = oppX > 1e-4 ? round2(1 / oppX) : 99;

  // Complete specialization in X (soja), trade 40% of X for Y at tradePrice
  let tradePoint: { x: number; y: number } | null = null;
  if (p.tradePrice > capY / capX) {
    const exportedX = capX * 0.4;
    const keptX = round2(capX - exportedX);
    const importedY = round2(exportedX * p.tradePrice);
    tradePoint = { x: keptX, y: importedY };
  }

  return {
    capX,
    capY,
    x,
    y,
    oppCostX: oppX,
    oppCostY: oppY,
    status: eff >= 0.99 ? 'efficient' : 'inefficient',
    tradePoint,
  };
}

export function samplePpfCurve(capX: number, capY: number, curvature: number, segments = 32): CurvePoint[] {
  const pts: CurvePoint[] = [];
  for (let i = 0; i <= segments; i++) {
    const x = (capX * i) / segments;
    pts.push({ x: round2(x), y: round2(ppfYAtX(x, capX, capY, curvature)) });
  }
  return pts;
}

export const ppfModel: SimulationModel<PpfParams> = {
  id: 'ppf',
  name: 'Fronteira de Possibilidades de Produção',
  defaultParams: DEFAULT_PPF_PARAMS,

  evaluate(rawParams: PpfParams, options: ModelEvaluateOptions = {}): SimulationState {
    const p: PpfParams = { ...DEFAULT_PPF_PARAMS, ...rawParams };
    const {
      showFeasible = true,
      showTrade = false,
      showInefficientPoint = false,
      showUnattainablePoint = false,
      visibleKpis,
      equilibriumLabel = 'A',
    } = options;

    const m = solvePpf(p);
    const curvePts = samplePpfCurve(m.capX, m.capY, p.curvature);
    const curves: CurveSpec[] = [
      {
        id: 'ppf',
        label: p.growth > 1.01 ? 'FPP₂' : 'FPP',
        role: 'demand',
        points: curvePts,
        labelPoint: { x: m.capX * 0.98, y: ppfYAtX(m.capX * 0.98, m.capX, m.capY, p.curvature) + 2 },
      },
    ];

    const areas: ShadedAreaSpec[] = [];
    if (showFeasible) {
      areas.push({
        id: 'feasible',
        label: showTrade ? '' : 'Possível',
        role: 'feasible',
        polygon: [{ x: 0, y: 0 }, ...curvePts, { x: 0, y: 0 }],
      });
    }

    const markers: PointMarkerSpec[] = [
      {
        id: 'prod',
        x: m.x,
        y: m.y,
        label: m.status === 'inefficient' ? 'C (ocioso)' : equilibriumLabel,
        role: m.status === 'inefficient' ? 'warn' : 'equilibrium',
        showGuides: true,
      },
    ];

    if (showInefficientPoint) {
      markers.push({
        id: 'ineff',
        x: round2(m.capX * 0.3),
        y: round2(m.capY * 0.3),
        label: 'C (ineficiente)',
        role: 'warn',
        showGuides: false,
      });
    }

    if (showUnattainablePoint) {
      markers.push({
        id: 'unatt',
        x: round2(m.capX * 0.78),
        y: round2(m.capY * 0.85),
        label: 'D (inatingível)',
        role: 'danger',
        showGuides: false,
      });
    }

    if (showTrade && m.tradePoint) {
      // Trade possibility line starting from complete specialization (capX, 0)
      const yIntercept = Math.min(70, m.capX * p.tradePrice);
      const xAtTop = m.capX - yIntercept / p.tradePrice;
      curves.push({
        id: 'trade',
        label: 'Troca',
        role: 'trade',
        dashed: true,
        points: [
          { x: round2(Math.max(0, xAtTop)), y: round2(yIntercept) },
          { x: m.capX, y: 0 },
        ],
        labelPoint: { x: round2(Math.max(4, xAtTop + 2)), y: round2(Math.min(66, yIntercept - 2)) },
      });
      markers.push({
        id: 'trade-pt',
        x: m.tradePoint.x,
        y: m.tradePoint.y,
        label: 'T (comércio)',
        role: 'warn',
        showGuides: true,
      });
    }

    const allKpis: KpiSpec[] = [
      {
        id: 'soja',
        label: 'SOJA (X)',
        value: m.x,
        formatted: `${formatNum(m.x, 0)} mil t`,
        tone: 'demand',
        deltaFormat: 'unit',
      },
      {
        id: 'maquinas',
        label: 'MÁQUINAS (Y)',
        value: m.y,
        formatted: `${formatNum(m.y, 1)} un.`,
        tone: 'supply',
        deltaFormat: 'unit',
      },
      {
        id: 'oppCost',
        label: 'CUSTO OPORT. (+1 SOJA)',
        value: m.oppCostX,
        formatted: `${formatNum(m.oppCostX, 2)} máq.`,
        tone: 'warning',
        deltaFormat: 'ratio',
      },
      {
        id: 'status',
        label: 'EFICIÊNCIA',
        value: m.status === 'efficient' ? 1 : 0,
        formatted: m.status === 'efficient' ? 'Eficiente' : 'Ocioso',
        tone: m.status === 'efficient' ? 'positive' : 'warning',
        deltaFormat: 'none',
      },
    ];

    const kpis = visibleKpis ? allKpis.filter((k) => visibleKpis.includes(k.id)) : allKpis;

    return {
      xAxis: { label: 'Soja (mil toneladas)', min: 0, max: 110, unit: 'mil t', step: 20 },
      yAxis: { label: 'Máquinas (unidades)', min: 0, max: 70, unit: 'un.', step: 10 },
      curves,
      areas,
      markers,
      bands: [],
      equilibrium: { x: m.x, y: m.y },
      kpis,
      formulaLines: [
        `Capacidade máxima: ${formatNum(m.capX)} soja  ou  ${formatNum(m.capY)} máquinas`,
        p.curvature <= 1.01
          ? `Custo de oportunidade constante: 1 soja = ${formatNum(m.oppCostX, 2)} máq.  |  1 máq. = ${formatNum(m.oppCostY, 2)} soja`
          : `FPP côncava (c = ${formatNum(p.curvature, 1)}): custo de oportunidade cresce ao especializar`,
      ],
      flows: {
        moneyIntensity: showTrade ? 0.9 : 0.55,
        goodsIntensity: showTrade ? 0.9 : 0.55,
        status: m.status === 'inefficient' ? 'surplus' : 'balanced',
        caption: showTrade
          ? 'Especializando-se em soja e trocando no mercado externo, o país consome fora da própria fronteira.'
          : 'Mais terra e trabalho em soja significa menos recursos livres para fabricar máquinas.',
        labels: {
          leftActor: 'Brasil (Soja)',
          rightActor: showTrade ? 'Parceiro (Máq.)' : 'Indústria local',
          topFlow: 'soja exportada →',
          bottomFlow: '← máquinas / peças',
          balancedBadge: showTrade ? 'Ganhos do comércio ativos' : 'Recursos bem alocados',
          surplusBadge: 'Recursos ociosos (desemprego)',
        },
      },
      legend: [
        { label: 'Fronteira (FPP)', role: 'demand' },
        { label: 'Ponto escolhido', role: 'eq' },
        ...(showTrade ? [{ label: 'Linha de comércio', role: 'warn' as const }] : []),
        { label: 'Fantasma anterior', role: 'ghost' },
      ],
    };
  },
};

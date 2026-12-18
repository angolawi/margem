import type {
  CurvePoint,
  CurveSpec,
  HorizontalBandSpec,
  KpiSpec,
  ModelEvaluateOptions,
  ModelParams,
  PointMarkerSpec,
  ShadedAreaSpec,
  SimulationModel,
  SimulationState,
} from '../types';

/**
 * Linear Supply & Demand model (illustrative coffee 500g market in R$ / thousand packs).
 *
 * Demand:  Qd(P) = (demandIntercept + demandShift) - demandSlope * P
 * Supply:  Qs(P) = (supplyIntercept + supplyShift) + supplySlope * P
 *
 * Default:
 *   Qd(P) = 100 - 2P   (choke price P = 50, Qmax = 100)
 *   Qs(P) = -10 + 3P   (min price P = 3.33, at P = 22 => Q = 56)
 *   Actually let's use super crisp round integers for learner intuition:
 *   Qd(P) = 100 - 2P
 *   Qs(P) = -20 + 2P
 *   Equilibrium: 100 - 2P = -20 + 2P => 4P = 120 => P* = R$ 30, Q* = 40 mil pacotes
 *   CS = 0.5 * (50 - 30) * 40 = R$ 400 mil
 *   PS = 0.5 * (30 - 10) * 40 = R$ 400 mil
 */
export interface SupplyDemandParams extends ModelParams {
  demandIntercept: number;
  demandSlope: number;
  supplyIntercept: number;
  supplySlope: number;
  /** Horizontal shift in Qd (+ = right / higher demand) */
  demandShift: number;
  /** Horizontal shift in Qs (+ = right / lower cost; - = left / higher cost) */
  supplyShift: number;
  /** Optional observed/controlled market price (<= 0 means free equilibrium) */
  observedPrice: number;
}

export const DEFAULT_SUPPLY_DEMAND_PARAMS: SupplyDemandParams = {
  demandIntercept: 100,
  demandSlope: 2,
  supplyIntercept: -20,
  supplySlope: 2,
  demandShift: 0,
  supplyShift: 0,
  observedPrice: 0,
};

export interface SupplyDemandMetrics {
  equilibrium: { p: number; q: number } | null;
  demandChokePrice: number;
  supplyMinPrice: number;
  consumerSurplus: number;
  producerSurplus: number;
  totalSurplus: number;
  observed: {
    price: number;
    qd: number;
    qs: number;
    traded: number;
    imbalance: number; // > 0 surplus (Qs - Qd), < 0 shortage
    status: 'balanced' | 'shortage' | 'surplus';
    dwl: number;
  } | null;
}

const X_MIN = 0;
const X_MAX = 100;
const Y_MIN = 0;
const Y_MAX = 60;

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function formatBRL(n: number): string {
  return `R$ ${n.toFixed(2).replace('.', ',')}`;
}

export function formatNum(n: number, decimals = 0): string {
  return n.toFixed(decimals).replace('.', ',');
}

export function quantityDemanded(p: SupplyDemandParams, price: number): number {
  const a = p.demandIntercept + p.demandShift;
  return Math.max(0, a - p.demandSlope * price);
}

export function quantitySupplied(p: SupplyDemandParams, price: number): number {
  const c = p.supplyIntercept + p.supplyShift;
  return Math.max(0, c + p.supplySlope * price);
}

export function inverseDemand(p: SupplyDemandParams, q: number): number {
  if (p.demandSlope <= 0) return Y_MAX;
  return (p.demandIntercept + p.demandShift - q) / p.demandSlope;
}

export function inverseSupply(p: SupplyDemandParams, q: number): number {
  if (p.supplySlope <= 0) return 0;
  return (q - (p.supplyIntercept + p.supplyShift)) / p.supplySlope;
}

export function solveSupplyDemand(p: SupplyDemandParams): SupplyDemandMetrics {
  const a = p.demandIntercept + p.demandShift;
  const b = p.demandSlope;
  const c = p.supplyIntercept + p.supplyShift;
  const d = p.supplySlope;

  const denom = b + d;
  const demandChokePrice = b > 0 ? a / b : Y_MAX;
  const supplyMinPrice = d > 0 ? Math.max(0, -c / d) : 0;

  let equilibrium: { p: number; q: number } | null = null;
  if (denom > 0) {
    const pStar = (a - c) / denom;
    const qStar = a - b * pStar;
    if (pStar >= 0 && qStar >= 0 && Number.isFinite(pStar) && Number.isFinite(qStar)) {
      equilibrium = { p: round2(pStar), q: round2(qStar) };
    }
  }

  let consumerSurplus = 0;
  let producerSurplus = 0;
  if (equilibrium) {
    const csHeight = Math.max(0, demandChokePrice - equilibrium.p);
    consumerSurplus = round2(0.5 * csHeight * equilibrium.q);

    // Integrate (P* - max(0, (q - c)/d)) from 0 to Q*
    // If supplyMinPrice >= 0 and c <= 0, simple triangle:
    if (c <= 0) {
      const psHeight = Math.max(0, equilibrium.p - supplyMinPrice);
      producerSurplus = round2(0.5 * psHeight * equilibrium.q);
    } else {
      // Trapezoid from q=c to q=Q* plus rectangle from 0 to min(c, Q*)
      const qZero = Math.min(c, equilibrium.q);
      const rect = equilibrium.p * qZero;
      const triBase = Math.max(0, equilibrium.q - qZero);
      const tri = 0.5 * equilibrium.p * triBase;
      producerSurplus = round2(rect + tri);
    }
  }

  let observed: SupplyDemandMetrics['observed'] = null;
  if (p.observedPrice > 0) {
    const price = round2(p.observedPrice);
    const qd = round2(quantityDemanded(p, price));
    const qs = round2(quantitySupplied(p, price));
    const traded = round2(Math.min(qd, qs));
    const imbalance = round2(qs - qd);
    const status: 'balanced' | 'shortage' | 'surplus' =
      Math.abs(imbalance) < 0.05 ? 'balanced' : imbalance > 0 ? 'surplus' : 'shortage';

    let dwl = 0;
    if (equilibrium && traded < equilibrium.q) {
      const pDemandAtTraded = inverseDemand(p, traded);
      const pSupplyAtTraded = Math.max(0, inverseSupply(p, traded));
      dwl = round2(0.5 * Math.max(0, pDemandAtTraded - pSupplyAtTraded) * (equilibrium.q - traded));
    }

    observed = { price, qd, qs, traded, imbalance, status, dwl };
  }

  return {
    equilibrium,
    demandChokePrice: round2(demandChokePrice),
    supplyMinPrice: round2(supplyMinPrice),
    consumerSurplus,
    producerSurplus,
    totalSurplus: round2(consumerSurplus + producerSurplus),
    observed,
  };
}

function clipLineToBox(
  fnPtoQ: (price: number) => number,
  fnQtoP: (q: number) => number,
): CurvePoint[] {
  const candidates: CurvePoint[] = [
    { x: X_MIN, y: fnQtoP(X_MIN) },
    { x: X_MAX, y: fnQtoP(X_MAX) },
    { x: fnPtoQ(Y_MIN), y: Y_MIN },
    { x: fnPtoQ(Y_MAX), y: Y_MAX },
  ];

  const inside = candidates.filter(
    (pt) =>
      Number.isFinite(pt.x) &&
      Number.isFinite(pt.y) &&
      pt.x >= X_MIN - 1e-6 &&
      pt.x <= X_MAX + 1e-6 &&
      pt.y >= Y_MIN - 1e-6 &&
      pt.y <= Y_MAX + 1e-6,
  );

  // Deduplicate close points
  const unique: CurvePoint[] = [];
  for (const pt of inside) {
    const clamped = {
      x: round2(Math.min(X_MAX, Math.max(X_MIN, pt.x))),
      y: round2(Math.min(Y_MAX, Math.max(Y_MIN, pt.y))),
    };
    if (!unique.some((u) => Math.hypot(u.x - clamped.x, u.y - clamped.y) < 0.05)) {
      unique.push(clamped);
    }
  }

  unique.sort((a, b) => a.x - b.x || a.y - b.y);
  return unique.length >= 2 ? [unique[0]!, unique[unique.length - 1]!] : [];
}

export const supplyDemandModel: SimulationModel<SupplyDemandParams> = {
  id: 'supply-demand',
  name: 'Oferta e Demanda',
  defaultParams: DEFAULT_SUPPLY_DEMAND_PARAMS,

  evaluate(rawParams: SupplyDemandParams, options: ModelEvaluateOptions = {}): SimulationState {
    const p: SupplyDemandParams = { ...DEFAULT_SUPPLY_DEMAND_PARAMS, ...rawParams };
    const {
      showDemand = true,
      showSupply = true,
      showEquilibrium = true,
      showSurplus = false,
      showObservedPrice = true,
      highlightPrice = null,
      visibleKpis,
      demandLabel = 'D',
      supplyLabel = 'O',
      equilibriumLabel = 'E',
    } = options;

    const metrics = solveSupplyDemand(p);
    const curves: CurveSpec[] = [];
    const areas: ShadedAreaSpec[] = [];
    const markers: PointMarkerSpec[] = [];
    const bands: HorizontalBandSpec[] = [];

    const a = round2(p.demandIntercept + p.demandShift);
    const c = round2(p.supplyIntercept + p.supplyShift);

    if (showDemand) {
      const pts = clipLineToBox(
        (price) => a - p.demandSlope * price,
        (q) => inverseDemand(p, q),
      );
      if (pts.length === 2) {
        curves.push({
          id: 'demand',
          label: demandLabel,
          role: 'demand',
          points: pts,
          labelPoint: pts[1],
        });
      }
    }

    if (showSupply) {
      const pts = clipLineToBox(
        (price) => c + p.supplySlope * price,
        (q) => inverseSupply(p, q),
      );
      if (pts.length === 2) {
        curves.push({
          id: 'supply',
          label: supplyLabel,
          role: 'supply',
          points: pts,
          labelPoint: pts[1],
        });
      }
    }

    if (showSurplus && showDemand && showSupply && metrics.equilibrium) {
      const { p: pStar, q: qStar } = metrics.equilibrium;
      if (pStar <= Y_MAX && qStar <= X_MAX) {
        areas.push({
          id: 'cs',
          label: 'EC',
          role: 'cs',
          polygon: [
            { x: 0, y: Math.min(Y_MAX, metrics.demandChokePrice) },
            { x: qStar, y: pStar },
            { x: 0, y: pStar },
          ],
        });

        const psPoly: CurvePoint[] = [{ x: 0, y: pStar }, { x: qStar, y: pStar }];
        if (c > 0) {
          psPoly.push({ x: Math.min(c, qStar), y: 0 }, { x: 0, y: 0 });
        } else {
          psPoly.push({ x: 0, y: Math.min(Y_MAX, metrics.supplyMinPrice) });
        }
        areas.push({
          id: 'ps',
          label: 'EP',
          role: 'ps',
          polygon: psPoly,
        });
      }
    }

    if (showEquilibrium && showDemand && showSupply && metrics.equilibrium) {
      markers.push({
        id: 'eq',
        x: metrics.equilibrium.q,
        y: metrics.equilibrium.p,
        label: equilibriumLabel,
        role: 'equilibrium',
        showGuides: true,
      });
    }

    if (highlightPrice !== null && highlightPrice > 0 && showDemand) {
      const qh = round2(quantityDemanded(p, highlightPrice));
      markers.push({
        id: 'highlight-demand',
        x: qh,
        y: highlightPrice,
        label: `(${formatNum(qh)}, ${formatBRL(highlightPrice)})`,
        role: 'demand',
        showGuides: true,
      });
    }

    if (showObservedPrice && metrics.observed && showDemand && showSupply) {
      const obs = metrics.observed;
      if (obs.price <= Y_MAX) {
        markers.push(
          {
            id: 'obs-d',
            x: obs.qd,
            y: obs.price,
            label: `Qd = ${formatNum(obs.qd)}`,
            role: 'demand',
            showGuides: false,
          },
          {
            id: 'obs-s',
            x: obs.qs,
            y: obs.price,
            label: `Qo = ${formatNum(obs.qs)}`,
            role: 'supply',
            showGuides: false,
          },
        );
        if (obs.status !== 'balanced') {
          bands.push({
            y: obs.price,
            xStart: Math.min(obs.qd, obs.qs),
            xEnd: Math.max(obs.qd, obs.qs),
            label:
              obs.status === 'shortage'
                ? `Escassez: ${formatNum(Math.abs(obs.imbalance))} mil`
                : `Excesso: ${formatNum(obs.imbalance)} mil`,
            role: obs.status,
          });
        }
      }
    }

    const activeObs = showObservedPrice ? metrics.observed : null;
    const statusLabel = activeObs
      ? activeObs.status === 'shortage'
        ? `Escassez (${formatNum(Math.abs(activeObs.imbalance))})`
        : activeObs.status === 'surplus'
          ? `Excesso (+${formatNum(activeObs.imbalance)})`
          : 'Equilíbrio'
      : showDemand && showSupply && metrics.equilibrium
        ? 'Equilíbrio'
        : '—';

    const statusTone: KpiSpec['tone'] = activeObs
      ? activeObs.status === 'balanced'
        ? 'positive'
        : 'danger'
      : showDemand && showSupply
        ? 'positive'
        : 'neutral';

    const allKpis: KpiSpec[] = [
      {
        id: 'price',
        label: activeObs ? 'PREÇO OBSERVADO' : 'PREÇO (P*)',
        value: activeObs ? activeObs.price : showDemand && showSupply && metrics.equilibrium ? metrics.equilibrium.p : null,
        formatted: activeObs
          ? formatBRL(activeObs.price)
          : showDemand && showSupply && metrics.equilibrium
            ? formatBRL(metrics.equilibrium.p)
            : '—',
        tone: activeObs ? 'warning' : 'positive',
      },
      {
        id: 'quantity',
        label: activeObs ? 'NEGOCIADA' : 'QUANTIDADE (Q*)',
        value: activeObs ? activeObs.traded : showDemand && showSupply && metrics.equilibrium ? metrics.equilibrium.q : null,
        formatted: activeObs
          ? `${formatNum(activeObs.traded)} mil`
          : showDemand && showSupply && metrics.equilibrium
            ? `${formatNum(metrics.equilibrium.q)} mil`
            : '—',
        tone: 'neutral',
      },
      {
        id: 'status',
        label: 'SITUAÇÃO',
        value: activeObs ? activeObs.imbalance : 0,
        formatted: statusLabel,
        tone: statusTone,
      },
      {
        id: 'cs',
        label: 'EXC. CONSUMIDOR',
        value: showDemand && showSupply && metrics.equilibrium ? metrics.consumerSurplus : null,
        formatted:
          showDemand && showSupply && metrics.equilibrium
            ? `R$ ${formatNum(metrics.consumerSurplus)} mil`
            : '—',
        tone: 'demand',
      },
      {
        id: 'ps',
        label: 'EXC. PRODUTOR',
        value: showDemand && showSupply && metrics.equilibrium ? metrics.producerSurplus : null,
        formatted:
          showDemand && showSupply && metrics.equilibrium
            ? `R$ ${formatNum(metrics.producerSurplus)} mil`
            : '—',
        tone: 'supply',
      },
    ];

    const kpis = visibleKpis ? allKpis.filter((k) => visibleKpis.includes(k.id)) : allKpis;

    const signC = c >= 0 ? `${formatNum(c)} + ${formatNum(p.supplySlope)}P` : `${formatNum(c)} + ${formatNum(p.supplySlope)}P`;
    const formulaLines = [
      `Qd = ${formatNum(a)} − ${formatNum(p.demandSlope)}P`,
      `Qo = ${signC}`,
      metrics.equilibrium
        ? `Qd = Qo  ⇒  P* = ${formatBRL(metrics.equilibrium.p)}  |  Q* = ${formatNum(metrics.equilibrium.q)} mil`
        : 'Sem equilíbrio positivo nestes parâmetros',
    ];

    const flows: SimulationState['flows'] = activeObs
      ? activeObs.status === 'shortage'
        ? {
            moneyIntensity: 1,
            goodsIntensity: 0.4,
            status: 'shortage',
            caption: `Muita procura (${formatNum(activeObs.qd)} mil) para pouca oferta (${formatNum(activeObs.qs)} mil) — fila e pressão para o preço subir.`,
          }
        : activeObs.status === 'surplus'
          ? {
              moneyIntensity: 0.4,
              goodsIntensity: 1,
              status: 'surplus',
              caption: `Prateleiras cheias (${formatNum(activeObs.qs)} mil) e poucos compradores (${formatNum(activeObs.qd)} mil) — pressão para descontos.`,
            }
          : {
              moneyIntensity: 0.72,
              goodsIntensity: 0.72,
              status: 'balanced',
              caption: `Tudo o que é ofertado (${formatNum(activeObs.traded)} mil pacotes) encontra comprador.`,
            }
      : {
          moneyIntensity: metrics.equilibrium ? Math.min(1, Math.max(0.25, metrics.equilibrium.q / 70)) : 0.6,
          goodsIntensity: metrics.equilibrium ? Math.min(1, Math.max(0.25, metrics.equilibrium.q / 70)) : 0.6,
          status: 'balanced',
          caption:
            showDemand && showSupply && metrics.equilibrium
              ? `Equilíbrio: ${formatNum(metrics.equilibrium.q)} mil pacotes trocados a ${formatBRL(metrics.equilibrium.p)}.`
              : 'Famílias pagam em reais e levam café; produtores recebem e cobrem seus custos.',
        };

    return {
      xAxis: { label: 'Quantidade (mil pacotes)', min: X_MIN, max: X_MAX, unit: 'mil', step: 20 },
      yAxis: { label: 'Preço (R$ / 500 g)', min: Y_MIN, max: Y_MAX, unit: 'R$', step: 10 },
      curves,
      areas,
      markers,
      bands,
      equilibrium: metrics.equilibrium ? { x: metrics.equilibrium.q, y: metrics.equilibrium.p } : null,
      kpis,
      formulaLines,
      flows,
    };
  },
};

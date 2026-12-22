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
import { formatNum, round2 } from './supplyDemand';

/**
 * Public Sector Economics: Stabilization & Development Promotion model (Lesson #19 — Items 2.1 & 2.2).
 *
 * Potential Output (Long-Run Capacity): Y* = 80 + 0.8 * infraInvestment
 * Aggregate Demand:  pi_DA(Y) = 4 + 0.20 * (A - Y)
 *   where A = 80 + cycleShock + 1.5 * fiscalStimulus - 3.0 * realInterestDelta + 0.8 * infraInvestment
 * Short-Run Aggregate Supply: pi_OA(Y) = 4 + 0.15 * (Y - Y*)
 *
 * At neutral baseline (all shocks = 0):
 *   Y* = 80, A = 80 => Y_eq = 80 (Hiato = 0%), Inflação pi_eq = 4,0% (na meta!).
 */
export interface PublicStabilizationParams extends ModelParams {
  /** Private demand cycle shock (-30 recession to +30 boom) */
  cycleShock: number;
  /** Countercyclical primary fiscal impulse (G - T, -20 to +30) */
  fiscalStimulus: number;
  /** Monetary policy stance: Selic real delta vs neutral (-4 to +6 p.p.) */
  realInterestDelta: number;
  /** Public development investment in infrastructure/human capital (0 to 30) */
  infraInvestment: number;
}

export const DEFAULT_PUBLIC_STABILIZATION_PARAMS: PublicStabilizationParams = {
  cycleShock: 0,
  fiscalStimulus: 0,
  realInterestDelta: 0,
  infraInvestment: 0,
};

export interface PublicStabilizationMetrics {
  yPotential: number;
  autonomousDemand: number;
  yEq: number;
  inflationEq: number;
  outputGap: number; // Y_eq - Y*
  outputGapPct: number;
}

const X_MIN = 20;
const X_MAX = 140;
const Y_MIN = 0;
const Y_MAX = 14;

export function solvePublicStabilization(
  raw: PublicStabilizationParams,
): PublicStabilizationMetrics {
  const p = { ...DEFAULT_PUBLIC_STABILIZATION_PARAMS, ...raw };
  const yPotential = 80 + 0.8 * p.infraInvestment;
  const autonomousDemand =
    80 +
    p.cycleShock +
    1.5 * p.fiscalStimulus -
    3.0 * p.realInterestDelta +
    0.8 * p.infraInvestment;

  // 4 + 0.20*(A - Y) = 4 + 0.15*(Y - Y*) => 0.35*Y = 0.20*A + 0.15*Y*
  const yEq = (4 * autonomousDemand + 3 * yPotential) / 7;
  const inflationEq = Math.max(0.2, 4 + 0.15 * (yEq - yPotential));
  const outputGap = yEq - yPotential;
  const outputGapPct = (outputGap / yPotential) * 100;

  return {
    yPotential: round2(yPotential),
    autonomousDemand: round2(autonomousDemand),
    yEq: round2(yEq),
    inflationEq: round2(inflationEq),
    outputGap: round2(outputGap),
    outputGapPct: round2(outputGapPct),
  };
}

export const publicStabilizationModel: SimulationModel<PublicStabilizationParams> = {
  id: 'public-stabilization',
  name: 'Setor Público: Estabilização e Desenvolvimento (DA-OA)',
  defaultParams: DEFAULT_PUBLIC_STABILIZATION_PARAMS,

  evaluate(
    rawParams: PublicStabilizationParams,
    options: ModelEvaluateOptions = {},
  ): SimulationState {
    const p = { ...DEFAULT_PUBLIC_STABILIZATION_PARAMS, ...rawParams };
    const { showDemand = true, showSupply = true, showEquilibrium = true, showSurplus = true, visibleKpis } = options;

    const m = solvePublicStabilization(p);
    const curves: CurveSpec[] = [];
    const areas: ShadedAreaSpec[] = [];
    const markers: PointMarkerSpec[] = [];

    // Long-Run Potential Output Y* (Development frontier)
    curves.push({
      id: 'potential-y',
      label: `Y* (${formatNum(m.yPotential)})`,
      role: 'trade',
      dashed: true,
      points: [
        { x: m.yPotential, y: Y_MIN },
        { x: m.yPotential, y: Y_MAX },
      ],
      labelPoint: { x: m.yPotential, y: 12.6 },
    });

    if (showDemand) {
      const y1 = X_MIN;
      const y2 = X_MAX;
      const pi1 = Math.min(Y_MAX, Math.max(Y_MIN, 4 + 0.2 * (m.autonomousDemand - y1)));
      const pi2 = Math.min(Y_MAX, Math.max(Y_MIN, 4 + 0.2 * (m.autonomousDemand - y2)));
      const xStart = pi1 >= Y_MAX ? m.autonomousDemand - (Y_MAX - 4) / 0.2 : y1;
      const xEnd = pi2 <= Y_MIN ? m.autonomousDemand - (Y_MIN - 4) / 0.2 : y2;
      curves.push({
        id: 'ad',
        label: 'DA',
        role: 'demand',
        points: [
          { x: round2(Math.max(X_MIN, xStart)), y: round2(4 + 0.2 * (m.autonomousDemand - Math.max(X_MIN, xStart))) },
          { x: round2(Math.min(X_MAX, xEnd)), y: round2(4 + 0.2 * (m.autonomousDemand - Math.min(X_MAX, xEnd))) },
        ],
        labelPoint: {
          x: round2(Math.min(X_MAX - 10, xEnd - 8)),
          y: round2(Math.max(1.2, 4 + 0.2 * (m.autonomousDemand - Math.min(X_MAX - 10, xEnd - 8)))),
        },
      });
    }

    if (showSupply) {
      const xStart = Math.max(X_MIN, m.yPotential + (Y_MIN - 4) / 0.15);
      const xEnd = Math.min(X_MAX, m.yPotential + (Y_MAX - 4) / 0.15);
      curves.push({
        id: 'sras',
        label: 'OAcp',
        role: 'supply',
        points: [
          { x: round2(xStart), y: round2(4 + 0.15 * (xStart - m.yPotential)) },
          { x: round2(xEnd), y: round2(4 + 0.15 * (xEnd - m.yPotential)) },
        ],
        labelPoint: {
          x: round2(xEnd - 10),
          y: round2(Math.min(Y_MAX - 1, 4 + 0.15 * (xEnd - 10 - m.yPotential))),
        },
      });
    }

    if (showSurplus && Math.abs(m.outputGap) >= 1) {
      areas.push({
        id: 'output-gap',
        label: m.outputGap < 0 ? 'Hiato Recessivo' : 'Sobre-aquecimento',
        role: m.outputGap < 0 ? 'dwl' : 'revenue',
        polygon: [
          { x: Math.min(m.yEq, m.yPotential), y: 0 },
          { x: Math.max(m.yEq, m.yPotential), y: 0 },
          { x: Math.max(m.yEq, m.yPotential), y: Math.max(4, m.inflationEq) },
          { x: Math.min(m.yEq, m.yPotential), y: Math.max(4, m.inflationEq) },
        ],
      });
    }

    if (showEquilibrium) {
      markers.push({
        id: 'eq-macro',
        x: m.yEq,
        y: m.inflationEq,
        label: Math.abs(m.outputGap) < 0.8 ? 'Pleno Emprego' : 'E',
        role: Math.abs(m.outputGap) < 0.8 ? 'equilibrium' : m.outputGap < 0 ? 'danger' : 'warn',
        showGuides: true,
      });
    }

    const allKpis: KpiSpec[] = [
      {
        id: 'gdp',
        label: 'PIB EFETIVO (Y)',
        value: m.yEq,
        formatted: `${formatNum(m.yEq, 1)} bi`,
        deltaFormat: 'unit',
        tone: Math.abs(m.outputGap) < 0.8 ? 'positive' : 'warning',
      },
      {
        id: 'potential',
        label: 'PIB POTENCIAL (Y*)',
        value: m.yPotential,
        formatted: `${formatNum(m.yPotential, 1)} bi`,
        deltaFormat: 'unit',
        tone: p.infraInvestment > 0 ? 'positive' : 'neutral',
      },
      {
        id: 'gap',
        label: 'HIATO DO PRODUTO',
        value: m.outputGapPct,
        formatted: `${m.outputGapPct > 0 ? '+' : ''}${formatNum(m.outputGapPct, 1)}%`,
        deltaFormat: 'percent',
        tone: Math.abs(m.outputGapPct) < 1 ? 'positive' : 'danger',
      },
      {
        id: 'inflation',
        label: 'INFLAÇÃO (IPCA)',
        value: m.inflationEq,
        formatted: `${formatNum(m.inflationEq, 1)}% a.a.`,
        deltaFormat: 'percent',
        tone: Math.abs(m.inflationEq - 4) <= 1 ? 'positive' : 'warning',
      },
    ];

    const kpis = visibleKpis ? allKpis.filter((k) => visibleKpis.includes(k.id)) : allKpis;

    return {
      xAxis: { label: 'PIB Real Y (índice R$ bi)', min: X_MIN, max: X_MAX, unit: 'bi', step: 20 },
      yAxis: { label: 'Inflação Anual (%)', min: Y_MIN, max: Y_MAX, unit: '%', step: 2 },
      curves,
      areas,
      markers,
      bands: [],
      equilibrium: { x: m.yEq, y: m.inflationEq },
      kpis,
      formulaLines: [
        `Capacidade Y* = 80 + 0,8·Infra = ${formatNum(m.yPotential, 1)} bi  |  Meta π* = 4,0%`,
        `Impulso DA: Ciclo (${p.cycleShock}) + 1,5·Fiscal (${p.fiscalStimulus}) − 3·Juros (${p.realInterestDelta})`,
        Math.abs(m.outputGap) < 0.8
          ? `Estabilização concluída: Y = Y* (${formatNum(m.yEq, 1)} bi) com inflação ancorada em ${formatNum(m.inflationEq, 1)}%`
          : m.outputGap < 0
            ? `Hiato recessivo (${formatNum(m.outputGapPct, 1)}%): ociosidade pede política anticíclica expansionista`
            : `Hiato inflacionário (+${formatNum(m.outputGapPct, 1)}%): pressão de demanda exige contenção fiscal/monetária`,
      ],
      flows: {
        moneyIntensity: Math.min(1, Math.max(0.25, m.autonomousDemand / 110)),
        goodsIntensity: Math.min(1, Math.max(0.25, m.yEq / 110)),
        status: Math.abs(m.outputGap) < 1 ? 'balanced' : m.outputGap < 0 ? 'shortage' : 'surplus',
        caption:
          Math.abs(m.outputGap) < 1
            ? 'Função estabilizadora e promoção do desenvolvimento alinhadas: produto no potencial e inflação na meta.'
            : m.outputGap < 0
              ? 'Demanda insuficiente gera desemprego: função estabilizadora (Musgrave) atua recompondo gasto agregado.'
              : 'Excesso de demanda pressiona preços acima da capacidade produtiva atual Y*.',
        labels: {
          leftActor: 'Estado (Fiscal / BC)',
          rightActor: 'Economia Real',
          topFlow: 'Gasto, Transferências e Infra',
          bottomFlow: 'Tributos, Emprego e Produto',
        },
      },
    };
  },
};

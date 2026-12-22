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
 * Market Structures model (Lesson #07 — Item 1.2 & Power of Market in 1.3):
 * Compares Perfect Competition (P = CMg), Monopoly (N = 1, RMg = CMg),
 * and Symmetric Cournot Oligopoly (N >= 2 firms).
 *
 * Inverse Demand: P(Q) = demandChoke - demandSlope * Q
 * Marginal Cost:  CMg(Q) = marginalCost + mcSlope * Q
 * Fixed Cost:     fixedCost (total industry or natural monopoly fixed cost)
 *
 * Defaults:
 *   P(Q) = 100 - Q, CMg = 20, CF = 200
 *   - Competitive (competitiveMode = 1): Q* = 80, P* = 20, DWL = 0, Lerner = 0%
 *   - Monopoly (firmCount = 1):          Q_M = 40, P_M = 60, DWL = 800, Lerner = 66,7%
 *   - Cournot Duopoly (firmCount = 2):   Q_2 = 53,33, P_2 = 46,67, HHI = 5000
 *   - Cournot 3 firms (firmCount = 3):   Q_3 = 60, P_3 = 40, HHI = 3333, DWL = 200
 */
export interface MarketStructuresParams extends ModelParams {
  demandChoke: number;
  demandSlope: number;
  marginalCost: number;
  mcSlope: number;
  fixedCost: number;
  /** Number of symmetric Cournot firms (1 = Monopoly, 2 = Duopoly, 3..15 = Oligopoly) */
  firmCount: number;
  /** 1 = Perfect Competition (price-taking P = CMg), 0 = Cournot/Monopoly by firmCount */
  competitiveMode: number;
}

export const DEFAULT_MARKET_STRUCTURES_PARAMS: MarketStructuresParams = {
  demandChoke: 100,
  demandSlope: 1,
  marginalCost: 20,
  mcSlope: 0,
  fixedCost: 200,
  firmCount: 1,
  competitiveMode: 0,
};

export interface MarketStructuresMetrics {
  qComp: number;
  pComp: number;
  qActive: number;
  pActive: number;
  mcAtActive: number;
  mrAtActive: number;
  lerner: number; // (P - CMg) / P in [0, 1]
  hhi: number; // 0 to 10000
  industryProfit: number;
  cs: number;
  dwl: number;
  structureLabel: string;
}

const X_MIN = 0;
const X_MAX = 100;
const Y_MIN = 0;
const Y_MAX = 110;

export function solveMarketStructures(raw: MarketStructuresParams): MarketStructuresMetrics {
  const p = { ...DEFAULT_MARKET_STRUCTURES_PARAMS, ...raw };
  const a = p.demandChoke;
  const b = Math.max(0.05, p.demandSlope);
  const c = p.marginalCost;
  const s = Math.max(0, p.mcSlope);
  const n = Math.max(1, Math.round(p.firmCount));
  const isComp = p.competitiveMode >= 0.5;

  const qComp = Math.max(0, (a - c) / (b + s));
  const pComp = Math.max(0, a - b * qComp);

  let qActive = qComp;
  if (!isComp) {
    // Symmetric Cournot equilibrium for N firms facing P(Q) = a - bQ and industry MC(Q) = c + sQ:
    // Each firm maximizes (a - b*Q - c - 0.5*s*Q)*q_i => P - b*q_i = c + s*Q => N*(a - c) = ((N + 1)*b + N*s)*Q
    qActive = Math.max(0, (n * (a - c)) / ((n + 1) * b + n * s));
  }

  const pActive = Math.max(0, a - b * qActive);
  const mcAtActive = c + s * qActive;
  const mrAtActive = a - 2 * b * qActive;
  const lerner = pActive > 0 ? Math.max(0, (pActive - mcAtActive) / pActive) : 0;
  const hhi = isComp ? 0 : Math.round(10000 / n);

  const variableCost = c * qActive + 0.5 * s * qActive * qActive;
  const totalRevenue = pActive * qActive;
  const industryProfit = totalRevenue - variableCost - p.fixedCost;

  const cs = 0.5 * Math.max(0, a - pActive) * qActive;
  const dwl =
    qActive < qComp
      ? 0.5 * Math.max(0, pActive - mcAtActive) * (qComp - qActive)
      : 0;

  const structureLabel = isComp
    ? 'Concorrência Perfeita'
    : n === 1
      ? 'Monopólio'
      : n === 2
        ? 'Duopólio (Cournot)'
        : `Oligopólio (${n} firmas)`;

  return {
    qComp: round2(qComp),
    pComp: round2(pComp),
    qActive: round2(qActive),
    pActive: round2(pActive),
    mcAtActive: round2(mcAtActive),
    mrAtActive: round2(mrAtActive),
    lerner: round2(lerner),
    hhi,
    industryProfit: round2(industryProfit),
    cs: round2(cs),
    dwl: round2(dwl),
    structureLabel,
  };
}

export const marketStructuresModel: SimulationModel<MarketStructuresParams> = {
  id: 'market-structures',
  name: 'Estruturas de Mercado (Concorrência, Monopólio e Oligopólio)',
  defaultParams: DEFAULT_MARKET_STRUCTURES_PARAMS,

  evaluate(
    rawParams: MarketStructuresParams,
    options: ModelEvaluateOptions = {},
  ): SimulationState {
    const p = { ...DEFAULT_MARKET_STRUCTURES_PARAMS, ...rawParams };
    const {
      showDemand = true,
      showSupply = true,
      showEquilibrium = true,
      showSurplus = true,
      visibleKpis,
    } = options;

    const m = solveMarketStructures(p);
    const curves: CurveSpec[] = [];
    const areas: ShadedAreaSpec[] = [];
    const markers: PointMarkerSpec[] = [];

    const a = p.demandChoke;
    const b = Math.max(0.05, p.demandSlope);

    if (showDemand) {
      const qMaxD = Math.min(X_MAX, a / b);
      curves.push({
        id: 'demand',
        label: 'D',
        role: 'demand',
        points: [
          { x: 0, y: Math.min(Y_MAX, a) },
          { x: round2(qMaxD), y: round2(Math.max(0, a - b * qMaxD)) },
        ],
        labelPoint: { x: round2(qMaxD * 0.88), y: round2(Math.max(4, a - b * qMaxD * 0.88)) },
      });

      // Marginal Revenue curve RMg = a - 2bQ
      if (p.competitiveMode < 0.5) {
        const qMaxMr = Math.min(X_MAX, a / (2 * b));
        curves.push({
          id: 'mr',
          label: 'RMg',
          role: 'reference',
          dashed: true,
          points: [
            { x: 0, y: Math.min(Y_MAX, a) },
            { x: round2(qMaxMr), y: 0 },
          ],
          labelPoint: { x: round2(qMaxMr * 0.82), y: round2(Math.max(6, a - 2 * b * qMaxMr * 0.82)) },
        });
      }
    }

    if (showSupply) {
      const qEnd = X_MAX;
      const yEnd = Math.min(Y_MAX, p.marginalCost + p.mcSlope * qEnd);
      curves.push({
        id: 'mc',
        label: 'CMg',
        role: 'supply',
        points: [
          { x: 0, y: p.marginalCost },
          { x: qEnd, y: round2(yEnd) },
        ],
        labelPoint: { x: 86, y: round2(Math.min(Y_MAX - 6, p.marginalCost + p.mcSlope * 86)) },
      });
    }

    if (showSurplus && showDemand && showSupply && m.qActive > 0) {
      areas.push({
        id: 'cs',
        label: 'EC',
        role: 'cs',
        polygon: [
          { x: 0, y: Math.min(Y_MAX, a) },
          { x: m.qActive, y: m.pActive },
          { x: 0, y: m.pActive },
        ],
      });

      if (m.pActive > m.mcAtActive) {
        areas.push({
          id: 'ps',
          label: 'Margem',
          role: 'ps',
          polygon: [
            { x: 0, y: m.pActive },
            { x: m.qActive, y: m.pActive },
            { x: m.qActive, y: m.mcAtActive },
            { x: 0, y: p.marginalCost },
          ],
        });
      }

      if (m.dwl > 0.5) {
        areas.push({
          id: 'dwl',
          label: 'Peso Morto',
          role: 'dwl',
          polygon: [
            { x: m.qActive, y: m.pActive },
            { x: m.qComp, y: m.pComp },
            { x: m.qActive, y: m.mcAtActive },
          ],
        });
      }
    }

    if (showEquilibrium && showDemand && showSupply) {
      if (p.competitiveMode < 0.5) {
        markers.push({
          id: 'eq-comp',
          x: m.qComp,
          y: m.pComp,
          label: 'Ecp',
          role: 'ghost',
          showGuides: false,
        });
      }
      markers.push({
        id: 'eq-active',
        x: m.qActive,
        y: m.pActive,
        label: p.competitiveMode >= 0.5 ? 'Ecp' : Math.round(p.firmCount) === 1 ? 'Em' : `E(${Math.round(p.firmCount)})`,
        role: p.competitiveMode >= 0.5 ? 'equilibrium' : 'warn',
        showGuides: true,
      });
    }

    const allKpis: KpiSpec[] = [
      {
        id: 'structure',
        label: 'ESTRUTURA',
        value: p.competitiveMode >= 0.5 ? 100 : Math.round(p.firmCount),
        formatted: m.structureLabel,
        deltaFormat: 'none',
        tone: p.competitiveMode >= 0.5 ? 'positive' : 'warning',
      },
      {
        id: 'price',
        label: 'PREÇO (P)',
        value: m.pActive,
        formatted: formatBRL(m.pActive),
        deltaFormat: 'brl',
        tone: m.pActive > m.pComp ? 'warning' : 'positive',
      },
      {
        id: 'quantity',
        label: 'QUANTIDADE (Q)',
        value: m.qActive,
        formatted: `${formatNum(m.qActive)} mil`,
        deltaFormat: 'mil',
        tone: 'neutral',
      },
      {
        id: 'lerner',
        label: 'ÍNDICE DE LERNER',
        value: round2(m.lerner * 100),
        formatted: `${formatNum(m.lerner * 100, 1)}%`,
        deltaFormat: 'percent',
        tone: m.lerner > 0.3 ? 'danger' : m.lerner > 0 ? 'warning' : 'positive',
      },
      {
        id: 'profit',
        label: 'LUCRO ECONÔMICO',
        value: m.industryProfit,
        formatted: `R$ ${formatNum(m.industryProfit)} mil`,
        deltaFormat: 'brl-mil',
        tone: m.industryProfit >= 0 ? 'supply' : 'danger',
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
      yAxis: { label: 'Preço e Custos (R$)', min: Y_MIN, max: Y_MAX, unit: 'R$', step: 20 },
      curves,
      areas,
      markers,
      bands: [],
      equilibrium: { x: m.qActive, y: m.pActive },
      kpis,
      formulaLines: [
        `P(Q) = ${formatNum(a)} − ${formatNum(b)}Q  |  RMg(Q) = ${formatNum(a)} − ${formatNum(2 * b)}Q`,
        `CMg = ${formatBRL(p.marginalCost)}  |  HHI = ${m.hhi}`,
        p.competitiveMode >= 0.5
          ? `Concorrência (P = CMg): P* = ${formatBRL(m.pActive)}, Q* = ${formatNum(m.qActive)} mil, Peso Morto = 0`
          : `${m.structureLabel}: P = ${formatBRL(m.pActive)} > CMg (${formatBRL(m.mcAtActive)}) ⇒ Lerner = ${formatNum(m.lerner * 100, 1)}%`,
      ],
      flows: {
        moneyIntensity: Math.min(1, Math.max(0.3, m.pActive / 80)),
        goodsIntensity: Math.min(1, Math.max(0.25, m.qActive / 80)),
        status: m.dwl > 300 ? 'shortage' : 'balanced',
        caption:
          p.competitiveMode >= 0.5
            ? 'Tomadoras de preço: a competição zera o markup sobre o custo marginal e maximiza o bem-estar social.'
            : `Poder de mercado restringe a produção de ${formatNum(m.qComp)} mil para ${formatNum(m.qActive)} mil para sustentar P = ${formatBRL(m.pActive)}.`,
        labels: {
          leftActor: 'Consumidores',
          rightActor: p.competitiveMode >= 0.5 ? 'Firmas competitivas' : Math.round(p.firmCount) === 1 ? 'Monopolista' : 'Oligopólio',
          topFlow: 'Receita (P × Q)',
          bottomFlow: 'Bens ofertados (Q)',
        },
      },
    };
  },
};

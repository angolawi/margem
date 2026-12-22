import type {
  KpiSpec,
  ModelParams,
  SimulationModel,
  SimulationState,
  StepVisibility,
} from './types';
import { supplyDemandModel, formatBRL, formatNum } from './models/supplyDemand';
import { ppfModel } from './models/ppf';
import { elasticityModel } from './models/elasticity';
import { surplusEfficiencyModel } from './models/surplusEfficiency';
import { marketStructuresModel } from './models/marketStructures';
import { marketFailuresModel } from './models/marketFailures';
import { publicStabilizationModel } from './models/publicStabilization';
import { naturalMonopolyRegulationModel } from './models/naturalMonopolyRegulation';

const registry = new Map<string, SimulationModel<any>>();
registry.set(supplyDemandModel.id, supplyDemandModel);
registry.set(ppfModel.id, ppfModel);
registry.set(elasticityModel.id, elasticityModel);
registry.set(surplusEfficiencyModel.id, surplusEfficiencyModel);
registry.set(marketStructuresModel.id, marketStructuresModel);
registry.set(marketFailuresModel.id, marketFailuresModel);
registry.set(publicStabilizationModel.id, publicStabilizationModel);
registry.set(naturalMonopolyRegulationModel.id, naturalMonopolyRegulationModel);

export function getModel(id: string): SimulationModel<any> {
  const model = registry.get(id);
  if (!model) {
    throw new Error(`Modelo econômico não encontrado: "${id}"`);
  }
  return model;
}

export function listModels(): string[] {
  return Array.from(registry.keys());
}

export interface EvaluatedStep {
  state: SimulationState;
  ghost: SimulationState | null;
}

function formatKpiDelta(kpi: KpiSpec, diff: number): string | null {
  const sign = diff > 0 ? '+' : '−';
  const abs = Math.abs(diff);
  const fmt =
    kpi.deltaFormat ??
    (kpi.id === 'price'
      ? 'brl'
      : kpi.id === 'cs' || kpi.id === 'ps'
        ? 'brl-mil'
        : kpi.id === 'status'
          ? 'none'
          : 'mil');

  switch (fmt) {
    case 'none':
      return null;
    case 'brl':
      return `${sign}${formatBRL(abs)}`;
    case 'brl-mil':
      return `${sign}R$ ${formatNum(abs)} mil`;
    case 'mil':
      return `${sign}${formatNum(abs)} mil`;
    case 'percent':
      return `${sign}${formatNum(abs, 1)}%`;
    case 'ratio':
      return `${sign}${formatNum(abs, 2)}`;
    case 'unit':
      return `${sign}${formatNum(abs, abs % 1 === 0 ? 0 : 1)}`;
  }
}

function attachKpiDeltas(current: KpiSpec[], previous: KpiSpec[] | null): KpiSpec[] {
  if (!previous) return current;
  return current.map((kpi) => {
    // Respect model-provided explicit delta (e.g. Elasticity revenueDelta P2 vs P1)
    if (kpi.delta !== undefined) return kpi;
    const prev = previous.find((p) => p.id === kpi.id);
    if (!prev || prev.value === null || kpi.value === null) return kpi;
    const diff = kpi.value - prev.value;
    if (Math.abs(diff) < 0.01) return kpi;
    const formatted = formatKpiDelta(kpi, diff);
    if (!formatted) return kpi;
    return {
      ...kpi,
      delta: formatted,
      deltaDirection: diff > 0 ? 'up' : 'down',
    };
  });
}

export function evaluateSimulation(
  modelId: string,
  params: ModelParams,
  visibility: StepVisibility = {},
  previousKpis: KpiSpec[] | null = null,
): EvaluatedStep {
  const model = getModel(modelId);
  const merged = { ...model.defaultParams, ...params };
  const rawState = model.evaluate(merged, visibility);

  let ghost: SimulationState | null = null;
  if (visibility.ghostParams) {
    const ghostMerged = { ...model.defaultParams, ...visibility.ghostParams };
    ghost = model.evaluate(ghostMerged, {
      ...visibility,
      showSurplus: false,
      showObservedPrice: false,
      showFeasible: false,
      showRevenue: false,
      showTrade: false,
      showInefficientPoint: false,
      showUnattainablePoint: false,
      demandLabel: 'D₀',
      supplyLabel: 'O₀',
      equilibriumLabel: visibility.ghostLabel ?? 'E₀',
    });
  }

  return {
    state: {
      ...rawState,
      kpis: attachKpiDeltas(rawState.kpis, previousKpis),
    },
    ghost,
  };
}

export * from './types';
export * from './models/supplyDemand';
export * from './models/ppf';
export * from './models/elasticity';
export * from './models/surplusEfficiency';
export * from './models/marketStructures';
export * from './models/marketFailures';
export * from './models/publicStabilization';
export * from './models/naturalMonopolyRegulation';

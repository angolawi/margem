export interface CurvePoint {
  x: number;
  y: number;
}

export type CurveRole = 'demand' | 'supply' | 'baseline' | 'reference' | 'trade';

export interface CurveSpec {
  id: string;
  label: string;
  role: CurveRole;
  points: CurvePoint[];
  dashed?: boolean;
  /** Optional position hint for the curve's label */
  labelPoint?: CurvePoint;
}

export type AreaRole = 'cs' | 'ps' | 'dwl' | 'shortage' | 'surplus' | 'revenue' | 'feasible';

export interface ShadedAreaSpec {
  id: string;
  label: string;
  role: AreaRole;
  polygon: CurvePoint[];
}

export interface PointMarkerSpec {
  id: string;
  x: number;
  y: number;
  label: string;
  role: 'equilibrium' | 'ghost' | 'observed' | 'demand' | 'supply' | 'danger' | 'warn';
  showGuides?: boolean;
}

export interface HorizontalBandSpec {
  y: number;
  xStart: number;
  xEnd: number;
  label: string;
  role: 'shortage' | 'surplus';
}

export type KpiTone = 'neutral' | 'positive' | 'warning' | 'danger' | 'demand' | 'supply';
export type KpiDeltaFormat = 'brl' | 'brl-mil' | 'mil' | 'percent' | 'ratio' | 'unit' | 'none';

export interface KpiSpec {
  id: string;
  label: string;
  value: number | null;
  formatted: string;
  tone?: KpiTone;
  deltaFormat?: KpiDeltaFormat;
  /** Optional text delta calculated against previous/baseline step */
  delta?: string | null;
  deltaDirection?: 'up' | 'down' | 'neutral';
}

export interface FlowLabels {
  leftActor: string;
  rightActor: string;
  topFlow: string;
  bottomFlow: string;
  balancedBadge?: string;
  shortageBadge?: string;
  surplusBadge?: string;
}

export interface FlowState {
  moneyIntensity: number;
  goodsIntensity: number;
  status: 'balanced' | 'shortage' | 'surplus';
  caption: string;
  labels?: FlowLabels;
}

export interface LegendItem {
  label: string;
  role: 'demand' | 'supply' | 'eq' | 'ghost' | 'warn' | 'danger';
}

export interface SimulationState {
  xAxis: { label: string; min: number; max: number; unit: string; step: number };
  yAxis: { label: string; min: number; max: number; unit: string; step: number };
  curves: CurveSpec[];
  areas: ShadedAreaSpec[];
  markers: PointMarkerSpec[];
  bands: HorizontalBandSpec[];
  equilibrium: { x: number; y: number } | null;
  kpis: KpiSpec[];
  formulaLines: string[];
  flows: FlowState;
  legend?: LegendItem[];
}

export interface ModelEvaluateOptions {
  showDemand?: boolean;
  showSupply?: boolean;
  showEquilibrium?: boolean;
  showSurplus?: boolean;
  showObservedPrice?: boolean;
  showTrade?: boolean;
  showRevenue?: boolean;
  showFeasible?: boolean;
  showInefficientPoint?: boolean;
  showUnattainablePoint?: boolean;
  highlightPrice?: number | null;
  visibleKpis?: string[];
  demandLabel?: string;
  supplyLabel?: string;
  equilibriumLabel?: string;
}

export type ModelParams = Record<string, number>;

export interface SimulationModel<P extends ModelParams = ModelParams> {
  id: string;
  name: string;
  defaultParams: P;
  evaluate: (params: P, options?: ModelEvaluateOptions) => SimulationState;
}

export interface StepVisibility extends ModelEvaluateOptions {
  mode?: 'actors-only' | 'chart-only' | 'split';
  showFormulaCard?: boolean;
  ghostParams?: ModelParams | null;
  ghostLabel?: string;
}

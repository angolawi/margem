import type { KpiSpec } from '@/engine/types';

interface Props {
  kpis: KpiSpec[];
}

export default function KpiStrip({ kpis }: Props) {
  const accentBar = (tone: KpiSpec['tone'], hasDelta: boolean) => {
    if (hasDelta) return 'border-l-[3px] border-l-warn bg-warn-soft/35';
    switch (tone) {
      case 'positive':
        return 'border-l-[3px] border-l-eq';
      case 'demand':
        return 'border-l-[3px] border-l-demand';
      case 'supply':
        return 'border-l-[3px] border-l-supply';
      case 'warning':
        return 'border-l-[3px] border-l-warn';
      case 'danger':
        return 'border-l-[3px] border-l-danger';
      default:
        return 'border-l-[3px] border-l-line-strong';
    }
  };

  const valueColor = (tone: KpiSpec['tone']) => {
    switch (tone) {
      case 'positive':
        return 'text-eq';
      case 'demand':
        return 'text-demand';
      case 'supply':
        return 'text-supply';
      case 'warning':
        return 'text-warn';
      case 'danger':
        return 'text-danger';
      default:
        return 'text-ink';
    }
  };

  const gridCols =
    kpis.length >= 5
      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5'
      : kpis.length === 4
        ? 'grid-cols-2 md:grid-cols-4'
        : 'grid-cols-3';

  return (
    <div aria-live="polite" className={`grid ${gridCols} gap-2`}>
      {kpis.map((kpi, idx) => {
        const hasDelta = Boolean(kpi.delta);
        const spanMobile = kpis.length === 5 && idx === 4 ? 'col-span-2 sm:col-span-1' : '';
        return (
          <div
            key={kpi.id}
            className={`min-w-0 rounded-xl bg-sheet border border-line px-2.5 py-1.5 transition-colors ${accentBar(kpi.tone, hasDelta)} ${spanMobile}`}
          >
            <div className="font-mono text-[9px] uppercase tracking-wider text-muted truncate">
              {kpi.label}
            </div>
            <div className="mt-0.5 flex items-baseline gap-1 flex-wrap">
              <span
                className={`font-mono text-xs sm:text-[13px] font-semibold tabular-nums truncate ${valueColor(kpi.tone)}`}
              >
                {kpi.formatted}
              </span>
              {kpi.delta && (
                <span className="font-mono text-[9.5px] font-semibold px-1 rounded bg-warn-soft text-warn tabular-nums">
                  {kpi.delta}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

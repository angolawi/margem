import { motion } from 'motion/react';
import type { FlowState } from '@/engine/types';

interface Props {
  flows: FlowState;
  compact?: boolean;
  paused?: boolean;
  speed?: number;
}

export default function IsometricActors({ flows, compact = false, paused = false, speed = 1 }: Props) {
  const moneyDuration = Math.max(0.8, (2.8 - flows.moneyIntensity * 1.4) / speed);
  const goodsDuration = Math.max(0.8, (2.8 - flows.goodsIntensity * 1.4) / speed);

  const moneyDots = flows.moneyIntensity > 0.75 ? 4 : flows.moneyIntensity > 0.45 ? 3 : 2;
  const goodsDots = flows.goodsIntensity > 0.75 ? 4 : flows.goodsIntensity > 0.45 ? 3 : 2;

  const statusColor =
    flows.status === 'balanced'
      ? 'text-eq bg-eq-soft border-eq-line'
      : flows.status === 'shortage'
        ? 'text-danger bg-danger-soft border-danger-line'
        : 'text-warn bg-warn-soft border-warn-line';

  const labels = flows.labels;
  const statusText =
    flows.status === 'balanced'
      ? (labels?.balancedBadge ?? 'Fluxo equilibrado')
      : flows.status === 'shortage'
        ? (labels?.shortageBadge ?? 'Escassez — mais procura que café')
        : (labels?.surplusBadge ?? 'Excesso — estoque sobrando');

  return (
    <div className={compact ? 'px-2 py-1 flex flex-col sm:flex-row items-center justify-center gap-2' : 'py-8 px-4 flex flex-col items-center justify-center'}>
      <svg
        viewBox="0 0 560 155"
        role="img"
        aria-label={`Diagrama isométrico de fluxo entre famílias e produtores de café: ${statusText}`}
        className={compact ? 'w-full max-w-[280px] h-auto shrink-0' : 'w-full max-w-lg mx-auto h-auto'}
      >
        {/* Top flow: Money (Famílias -> Produtores) */}
        <path
          d="M 152 54 Q 280 18 408 54"
          fill="none"
          stroke="var(--accent-demand)"
          strokeWidth="2"
          strokeDasharray="5 5"
          opacity="0.6"
        />
        <text
          x="280"
          y="22"
          textAnchor="middle"
          className="fill-demand font-mono text-[10px] font-semibold"
        >
          {labels?.topFlow ?? 'R$ pagamento →'}
        </text>
        {!paused &&
          Array.from({ length: moneyDots }).map((_, i) => (
            <motion.circle
              key={`m-${i}`}
              r="4.5"
              fill="var(--accent-demand)"
              stroke="var(--bg-sheet)"
              strokeWidth="1.5"
              initial={{ offsetDistance: `${(i / moneyDots) * 100}%` } as any}
              animate={{ cx: [158, 280, 402], cy: [52, 34, 52], opacity: [0.2, 1, 0.2] }}
              transition={{
                duration: moneyDuration,
                repeat: Infinity,
                delay: (i * moneyDuration) / moneyDots,
                ease: 'linear',
              }}
            />
          ))}

        {/* Bottom flow: Goods (Produtores -> Famílias) */}
        <path
          d="M 408 98 Q 280 134 152 98"
          fill="none"
          stroke="var(--accent-supply)"
          strokeWidth="2"
          strokeDasharray="5 5"
          opacity="0.6"
        />
        <text
          x="280"
          y="140"
          textAnchor="middle"
          className="fill-supply font-mono text-[10px] font-semibold"
        >
          {labels?.bottomFlow ?? '← pacotes de café'}
        </text>
        {!paused &&
          Array.from({ length: goodsDots }).map((_, i) => (
            <motion.circle
              key={`g-${i}`}
              r="4.5"
              fill="var(--accent-supply)"
              stroke="var(--bg-sheet)"
              strokeWidth="1.5"
              animate={{ cx: [402, 280, 158], cy: [99, 118, 99], opacity: [0.2, 1, 0.2] }}
              transition={{
                duration: goodsDuration,
                repeat: Infinity,
                delay: (i * goodsDuration) / goodsDots,
                ease: 'linear',
              }}
            />
          ))}

        {/* Left isometric tile: Famílias */}
        <g transform="translate(38, 28)">
          {/* Base diamond */}
          <polygon
            points="58,68 112,92 58,116 4,92"
            className="fill-demand-soft stroke-ink"
            strokeWidth="1.8"
          />
          <polygon
            points="4,92 58,116 58,124 4,100"
            className="fill-demand-line stroke-ink"
            strokeWidth="1.5"
          />
          <polygon
            points="112,92 58,116 58,124 112,100"
            className="fill-demand stroke-ink"
            strokeWidth="1.5"
            opacity="0.7"
          />
          {/* Simple isometric house */}
          <polygon points="58,28 84,42 58,56 32,42" className="fill-demand stroke-ink" strokeWidth="1.8" />
          <polygon points="34,43 58,56 58,86 34,73" className="fill-sheet stroke-ink" strokeWidth="1.6" />
          <polygon points="82,43 58,56 58,86 82,73" className="fill-panel stroke-ink" strokeWidth="1.6" />
          {/* Door */}
          <polygon points="51,68 57,71 57,85 51,82" className="fill-demand-line stroke-ink" strokeWidth="1.1" />
          {/* Label pill */}
          <rect x="4" y="96" width="108" height="22" rx="11" className="fill-sheet stroke-ink" strokeWidth="1.6" />
          <text x="58" y="110.5" textAnchor="middle" className="fill-ink font-mono text-[10px] font-semibold">
            {labels?.leftActor ?? 'Famílias'}
          </text>
        </g>

        {/* Right isometric tile: Produtores / Torrefação */}
        <g transform="translate(406, 28)">
          <polygon
            points="58,68 112,92 58,116 4,92"
            className="fill-supply-soft stroke-ink"
            strokeWidth="1.8"
          />
          <polygon
            points="4,92 58,116 58,124 4,100"
            className="fill-supply-line stroke-ink"
            strokeWidth="1.5"
          />
          <polygon
            points="112,92 58,116 58,124 112,100"
            className="fill-supply stroke-ink"
            strokeWidth="1.5"
            opacity="0.7"
          />
          {/* Simple isometric roastery / shop */}
          <polygon points="58,24 88,39 58,54 28,39" className="fill-supply stroke-ink" strokeWidth="1.8" />
          <polygon points="30,40 58,54 58,86 30,72" className="fill-sheet stroke-ink" strokeWidth="1.6" />
          <polygon points="86,40 58,54 58,86 86,72" className="fill-panel stroke-ink" strokeWidth="1.6" />
          {/* Chimney */}
          <rect x="66" y="14" width="10" height="16" rx="2" className="fill-panel stroke-ink" strokeWidth="1.5" />
          {/* Coffee bean emblem */}
          <ellipse cx="44" cy="64" rx="5" ry="7" className="fill-supply-line stroke-ink" strokeWidth="1.1" />
          {/* Label pill */}
          <rect x="2" y="96" width="112" height="22" rx="11" className="fill-sheet stroke-ink" strokeWidth="1.6" />
          <text x="58" y="110.5" textAnchor="middle" className="fill-ink font-mono text-[10px] font-semibold">
            {labels?.rightActor ?? 'Produtores'}
          </text>
        </g>
      </svg>

      <div className={compact ? 'flex flex-col items-center sm:items-start gap-0.5 text-center sm:text-left' : 'mt-2 flex flex-col items-center gap-1 text-center'}>
        <span className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-semibold ${statusColor}`}>
          {statusText}
        </span>
        {!compact && <p className="text-xs text-muted max-w-md">{flows.caption}</p>}
      </div>
    </div>
  );
}

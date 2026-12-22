import { motion } from 'motion/react';
import type { SimulationState } from '@/engine/types';
import { formatNum } from '@/engine/models/supplyDemand';

interface Props {
  state: SimulationState;
  ghost: SimulationState | null;
  showFormulaCard?: boolean;
  speed?: number;
  title?: string;
}

const W = 640;
const H = 310;
const PAD = { top: 20, right: 44, bottom: 44, left: 68 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

export default function EconStage({
  state,
  ghost,
  showFormulaCard = false,
  speed = 1,
  title = 'Gráfico econômico interativo',
}: Props) {
  const { xAxis, yAxis } = state;
  const dur = Math.max(0.18, 0.45 / speed);

  const sx = (x: number) => PAD.left + ((x - xAxis.min) / (xAxis.max - xAxis.min)) * PLOT_W;
  const sy = (y: number) => PAD.top + PLOT_H - ((y - yAxis.min) / (yAxis.max - yAxis.min)) * PLOT_H;

  const xTicks: number[] = [];
  for (let v = xAxis.min; v <= xAxis.max; v += xAxis.step) xTicks.push(v);

  const yTicks: number[] = [];
  for (let v = yAxis.min; v <= yAxis.max; v += yAxis.step) yTicks.push(v);

  const curveColor = (role: string) => {
    if (role === 'demand') return 'var(--accent-demand)';
    if (role === 'supply') return 'var(--accent-supply)';
    if (role === 'trade') return 'var(--accent-warn)';
    return 'var(--text-muted)';
  };

  const markerColor = (role: string) => {
    if (role === 'equilibrium') return 'var(--accent-eq)';
    if (role === 'demand') return 'var(--accent-demand)';
    if (role === 'supply') return 'var(--accent-supply)';
    if (role === 'danger') return 'var(--accent-danger)';
    if (role === 'warn') return 'var(--accent-warn)';
    return 'var(--text-muted)';
  };

  const areaFill = (role: string) => {
    if (role === 'cs' || role === 'feasible') return 'var(--accent-demand)';
    if (role === 'ps') return 'var(--accent-supply)';
    if (role === 'dwl' || role === 'shortage') return 'var(--accent-danger)';
    if (role === 'revenue') return 'var(--accent-warn)';
    return 'var(--accent-warn)';
  };

  const pathD = (pts: Array<{ x: number; y: number }>) =>
    pts
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${sx(pt.x).toFixed(1)} ${sy(pt.y).toFixed(1)}`)
      .join(' ');

  const polygonPoints = (pts: Array<{ x: number; y: number }>) =>
    pts.map((pt) => `${sx(pt.x).toFixed(1)},${sy(pt.y).toFixed(1)}`).join(' ');

  const centroid = (pts: Array<{ x: number; y: number }>) => {
    const n = pts.length || 1;
    return {
      x: pts.reduce((acc, p) => acc + sx(p.x), 0) / n,
      y: pts.reduce((acc, p) => acc + sy(p.y), 0) / n,
    };
  };

  const ghostEq = ghost?.equilibrium;
  const currEq = state.equilibrium;
  const eqMoved =
    ghostEq &&
    currEq &&
    state.markers.some((m) => m.role === 'equilibrium') &&
    (Math.abs(ghostEq.x - currEq.x) > 0.2 || Math.abs(ghostEq.y - currEq.y) > 0.2);

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        className="w-full max-h-[320px] h-auto mx-auto block select-none overflow-visible"
      >
        <defs>
          <marker
            id="eq-arrow"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-warn)" />
          </marker>
        </defs>

        {/* Grid lines */}
        {xTicks.map((t) => (
          <g key={`xg-${t}`}>
            <line
              x1={sx(t)}
              y1={PAD.top}
              x2={sx(t)}
              y2={PAD.top + PLOT_H}
              stroke="var(--border-line)"
              strokeWidth={t === xAxis.min ? 0 : 1}
              strokeDasharray="3 4"
              opacity={0.75}
            />
            <text
              x={sx(t)}
              y={PAD.top + PLOT_H + 18}
              textAnchor="middle"
              className="fill-muted font-mono text-[11px] tabular-nums"
            >
              {t}
            </text>
          </g>
        ))}

        {yTicks.map((t) => (
          <g key={`yg-${t}`}>
            <line
              x1={PAD.left}
              y1={sy(t)}
              x2={PAD.left + PLOT_W}
              y2={sy(t)}
              stroke="var(--border-line)"
              strokeWidth={t === yAxis.min ? 0 : 1}
              strokeDasharray="3 4"
              opacity={0.75}
            />
            <text
              x={PAD.left - 10}
              y={sy(t) + 4}
              textAnchor="end"
              className="fill-muted font-mono text-[11px] tabular-nums"
            >
              {t}
            </text>
          </g>
        ))}

        {/* Shaded areas */}
        {state.areas.map((area) => {
          const c = centroid(area.polygon);
          return (
            <g key={area.id}>
              <motion.polygon
                initial={{ opacity: 0 }}
                animate={{
                  opacity: area.role === 'feasible' ? 0.08 : 0.16,
                  points: polygonPoints(area.polygon),
                }}
                transition={{ duration: dur, ease: 'easeInOut' }}
                fill={areaFill(area.role)}
              />
              {area.label && (
                <motion.text
                  animate={{ x: c.x, y: c.y + 4, opacity: 0.9 }}
                  textAnchor="middle"
                  transition={{ duration: dur, ease: 'easeInOut' }}
                  fill={areaFill(area.role)}
                  className="font-mono text-[10.5px] font-semibold"
                >
                  {area.label}
                </motion.text>
              )}
            </g>
          );
        })}

        {/* Axes */}
        <line
          x1={PAD.left}
          y1={PAD.top}
          x2={PAD.left}
          y2={PAD.top + PLOT_H}
          stroke="var(--stroke-ink)"
          strokeWidth={1.8}
          strokeLinecap="round"
        />
        <line
          x1={PAD.left}
          y1={PAD.top + PLOT_H}
          x2={PAD.left + PLOT_W}
          y2={PAD.top + PLOT_H}
          stroke="var(--stroke-ink)"
          strokeWidth={1.8}
          strokeLinecap="round"
        />

        {/* Axis labels */}
        <text
          x={PAD.left + PLOT_W / 2}
          y={H - 10}
          textAnchor="middle"
          className="fill-ink-soft font-mono text-[11px] font-medium"
        >
          {xAxis.label}
        </text>
        <text
          x={14}
          y={PAD.top + PLOT_H / 2}
          textAnchor="middle"
          transform={`rotate(-90, 14, ${PAD.top + PLOT_H / 2})`}
          className="fill-ink-soft font-mono text-[11px] font-medium"
        >
          {yAxis.label}
        </text>

        {/* Ghost curves (previous baseline) */}
        {ghost?.curves.map((curve) => {
          if (curve.points.length < 2) return null;
          const dGhost = pathD(curve.points);
          const curr = state.curves.find((c) => c.id === curve.id);
          if (curr && pathD(curr.points) === dGhost) return null;
          return (
            <g key={`ghost-${curve.id}`} opacity={0.4}>
              <path
                d={dGhost}
                fill="none"
                stroke={curveColor(curve.role)}
                strokeWidth={2}
                strokeDasharray="6 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {curve.labelPoint && (
                <text
                  x={sx(curve.labelPoint.x) + 6}
                  y={sy(curve.labelPoint.y) + 4}
                  fill={curveColor(curve.role)}
                  className="font-mono text-[10.5px] font-semibold"
                >
                  {curve.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Ghost equilibrium dot */}
        {eqMoved && ghostEq && (
          <g opacity={0.55}>
            <line
              x1={sx(ghostEq.x)}
              y1={sy(ghostEq.y)}
              x2={sx(ghostEq.x)}
              y2={PAD.top + PLOT_H}
              stroke="var(--text-muted)"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            <line
              x1={PAD.left}
              y1={sy(ghostEq.y)}
              x2={sx(ghostEq.x)}
              y2={sy(ghostEq.y)}
              stroke="var(--text-muted)"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            <circle
              cx={sx(ghostEq.x)}
              cy={sy(ghostEq.y)}
              r={5.5}
              fill="var(--bg-sheet)"
              stroke="var(--text-muted)"
              strokeWidth={2}
              strokeDasharray="2 2"
            />
            <text
              x={sx(ghostEq.x) - 18}
              y={sy(ghostEq.y) - 10}
              className="fill-muted font-mono text-[11px] font-semibold"
            >
              {ghost?.markers.find((m) => m.role === 'equilibrium')?.label ?? 'E₀'}
            </text>
            {/* Shift arrow */}
            <motion.line
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                x1: sx(ghostEq.x),
                y1: sy(ghostEq.y),
                x2: sx(currEq!.x),
                y2: sy(currEq!.y),
              }}
              transition={{ duration: dur, ease: 'easeInOut' }}
              stroke="var(--accent-warn)"
              strokeWidth={2}
              markerEnd="url(#eq-arrow)"
            />
          </g>
        )}

        {/* Active curves (supports both linear and multi-point concave curves) */}
        {state.curves.map((curve) => {
          if (curve.points.length < 2) return null;
          const d = pathD(curve.points);
          const pillW = Math.max(28, curve.label.length * 7.5 + 12);
          return (
            <g key={curve.id}>
              <motion.path
                initial={{ opacity: 0, d }}
                animate={{ opacity: 1, d }}
                transition={{ duration: dur, ease: 'easeInOut' }}
                fill="none"
                stroke={curveColor(curve.role)}
                strokeWidth={curve.dashed ? 2.4 : 3}
                strokeDasharray={curve.dashed ? '6 5' : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {curve.labelPoint && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    x: Math.min(W - pillW - 4, sx(curve.labelPoint.x) + 6),
                    y: Math.max(4, sy(curve.labelPoint.y) - 10),
                  }}
                  transition={{ duration: dur, ease: 'easeInOut' }}
                >
                  <rect
                    width={pillW}
                    height={20}
                    rx={6}
                    fill="var(--bg-sheet)"
                    stroke={curveColor(curve.role)}
                    strokeWidth={1.6}
                  />
                  <text
                    x={pillW / 2}
                    y={14}
                    textAnchor="middle"
                    fill={curveColor(curve.role)}
                    className="font-mono text-[10.5px] font-bold"
                  >
                    {curve.label}
                  </text>
                </motion.g>
              )}
            </g>
          );
        })}

        {/* Shortage / surplus horizontal bands */}
        {state.bands.map((band, idx) => {
          const yPx = sy(band.y);
          const x1Px = sx(band.xStart);
          const x2Px = sx(band.xEnd);
          const midX = (x1Px + x2Px) / 2;
          const color = band.role === 'shortage' ? 'var(--accent-danger)' : 'var(--accent-warn)';
          return (
            <g key={`band-${idx}`}>
              {/* Full price line */}
              <motion.line
                animate={{ y1: yPx, y2: yPx }}
                x1={PAD.left}
                x2={PAD.left + PLOT_W}
                stroke={color}
                strokeWidth={1.2}
                strokeDasharray="4 4"
                opacity={0.7}
                transition={{ duration: dur }}
              />
              {/* Highlighted segment */}
              <motion.line
                animate={{ x1: x1Px, x2: x2Px, y1: yPx, y2: yPx }}
                stroke={color}
                strokeWidth={4.5}
                strokeLinecap="round"
                transition={{ duration: dur }}
              />
              {/* Label pill */}
              <motion.g
                animate={{ x: midX, y: yPx - 28 }}
                transition={{ duration: dur }}
              >
                <rect
                  x={-72}
                  y={0}
                  width={144}
                  height={22}
                  rx={11}
                  fill="var(--bg-sheet)"
                  stroke={color}
                  strokeWidth={1.5}
                />
                <text
                  x={0}
                  y={14.5}
                  textAnchor="middle"
                  fill={color}
                  className="font-mono text-[10.5px] font-semibold"
                >
                  {band.label}
                </text>
              </motion.g>
            </g>
          );
        })}

        {/* Point markers & dashed guides */}
        {state.markers.map((m) => {
          const cx = sx(m.x);
          const cy = sy(m.y);
          const color = markerColor(m.role);
          const isEq = m.role === 'equilibrium';
          return (
            <g key={m.id}>
              {m.showGuides && (
                <>
                  <motion.line
                    animate={{ x1: cx, y1: cy, x2: cx }}
                    y2={PAD.top + PLOT_H}
                    stroke={color}
                    strokeWidth={1.2}
                    strokeDasharray="4 3"
                    opacity={0.7}
                    transition={{ duration: dur }}
                  />
                  <motion.line
                    x1={PAD.left}
                    animate={{ y1: cy, x2: cx, y2: cy }}
                    stroke={color}
                    strokeWidth={1.2}
                    strokeDasharray="4 3"
                    opacity={0.7}
                    transition={{ duration: dur }}
                  />
                  {/* Y axis badge */}
                  <motion.g animate={{ y: cy - 9 }} transition={{ duration: dur }}>
                    <rect
                      x={PAD.left - 44}
                      width={38}
                      height={18}
                      rx={5}
                      fill={color}
                    />
                    <text
                      x={PAD.left - 25}
                      y={12.5}
                      textAnchor="middle"
                      fill="var(--bg-sheet)"
                      className="font-mono text-[10px] font-semibold tabular-nums"
                    >
                      {formatNum(m.y)}
                    </text>
                  </motion.g>
                  {/* X axis badge */}
                  <motion.g animate={{ x: cx - 18 }} transition={{ duration: dur }}>
                    <rect
                      y={PAD.top + PLOT_H + 5}
                      width={36}
                      height={18}
                      rx={5}
                      fill={color}
                    />
                    <text
                      x={18}
                      y={PAD.top + PLOT_H + 17.5}
                      textAnchor="middle"
                      fill="var(--bg-sheet)"
                      className="font-mono text-[10px] font-semibold tabular-nums"
                    >
                      {formatNum(m.x)}
                    </text>
                  </motion.g>
                </>
              )}

              <motion.circle
                animate={{ cx, cy }}
                transition={{ duration: dur, ease: 'easeInOut' }}
                r={isEq ? 6.5 : 5}
                fill={color}
                stroke="var(--bg-sheet)"
                strokeWidth={2.5}
              />

              <motion.text
                animate={{
                  x: cx + (isEq || m.role === 'danger' || m.role === 'warn' ? 0 : m.role === 'demand' ? 10 : -10),
                  y: cy + (isEq || m.role === 'danger' || m.role === 'warn' || m.role === 'ghost' ? -13 : 18),
                }}
                textAnchor={isEq || m.role === 'danger' || m.role === 'warn' || m.role === 'ghost' ? 'middle' : m.role === 'supply' ? 'end' : 'start'}
                transition={{ duration: dur, ease: 'easeInOut' }}
                fill={color}
                stroke="var(--bg-sheet)"
                strokeWidth={4}
                paintOrder="stroke"
                className="font-mono text-[11px] font-bold"
              >
                {m.label}
              </motion.text>
            </g>
          );
        })}
      </svg>

      {/* Optional inline formula card — placed cleanly below the SVG so it never covers curves */}
      {showFormulaCard && state.formulaLines.length > 0 && (
        <div className="mt-2 rounded-xl bg-sheet border border-line-strong px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-ink tabular-nums">
            <span className="text-[9.5px] uppercase tracking-wider text-muted font-semibold">
              Equações
            </span>
            {state.formulaLines.slice(0, -1).map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </div>
          <div className="font-mono text-[11px] font-semibold text-eq tabular-nums">
            {state.formulaLines[state.formulaLines.length - 1]}
          </div>
        </div>
      )}
    </div>
  );
}

import { Pin, RotateCcw } from 'lucide-react';
import type { PlaygroundSlider } from '@/data/lessonTypes';
import type { ModelParams } from '@/engine/types';

interface Props {
  intro: string;
  sliders: PlaygroundSlider[];
  params: ModelParams;
  onChange: (param: string, value: number) => void;
  showSurplus: boolean;
  onToggleSurplus: () => void;
  areaToggleLabel?: string;
  showFormula: boolean;
  onToggleFormula: () => void;
  hasGhost: boolean;
  onPinGhost: () => void;
  onReset: () => void;
  onContinue: () => void;
}

export default function PlaygroundControls({
  intro,
  sliders,
  params,
  onChange,
  showSurplus,
  onToggleSurplus,
  areaToggleLabel = 'Mostrar áreas de excedente (EC e EP)',
  showFormula,
  onToggleFormula,
  hasGhost,
  onPinGhost,
  onReset,
  onContinue,
}: Props) {
  return (
    <div className="card-sheet p-4 space-y-4">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-supply">
          Laboratório livre
        </span>
        <h2 className="font-display text-xl font-bold text-ink mt-0.5">Brinque com as variáveis</h2>
        <p className="text-xs text-muted mt-1 leading-relaxed">{intro}</p>
      </div>

      <div className="space-y-4">
        {sliders.map((s) => {
          const val = params[s.param] ?? 0;
          const badgeColor =
            s.role === 'demand'
              ? 'text-demand bg-demand-soft'
              : s.role === 'supply'
                ? 'text-supply bg-supply-soft'
                : 'text-ink bg-panel';
          const isShift = s.min < 0 && s.max > 0;
          const formatted =
            s.param === 'observedPrice' && val === 0
              ? 'Livre'
              : `${isShift && val > 0 ? '+' : ''}${val}${s.unit ?? ''}`;
          return (
            <div key={s.param} className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor={`sl-${s.param}`} className="text-xs font-medium text-ink">
                  {s.label}
                </label>
                <span className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded tabular-nums ${badgeColor}`}>
                  {formatted}
                </span>
              </div>
              <input
                id={`sl-${s.param}`}
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={val}
                onChange={(e) => onChange(s.param, Number(e.target.value))}
                className="w-full econ-slider"
              />
              <p className="text-[11px] text-muted">{s.help}</p>
            </div>
          );
        })}
      </div>

      <div className="pt-2 border-t border-line space-y-2">
        <label className="flex items-center gap-2 text-xs text-ink-soft cursor-pointer">
          <input
            type="checkbox"
            checked={showSurplus}
            onChange={onToggleSurplus}
            className="rounded accent-demand"
          />
          {areaToggleLabel}
        </label>
        <label className="flex items-center gap-2 text-xs text-ink-soft cursor-pointer">
          <input
            type="checkbox"
            checked={showFormula}
            onChange={onToggleFormula}
            className="rounded accent-demand"
          />
          Mostrar cartão de equações no gráfico
        </label>
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t border-line">
        <button
          type="button"
          onClick={onPinGhost}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            hasGhost
              ? 'bg-warn-soft border-warn-line text-warn font-semibold'
              : 'bg-sheet border-line-strong text-ink-soft hover:bg-panel'
          }`}
        >
          <Pin className="w-3.5 h-3.5" />
          {hasGhost ? 'Limpar fantasma' : 'Fixar fantasma'}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-line-strong bg-sheet text-ink-soft hover:bg-panel"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Resetar
        </button>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="w-full px-4 py-2 rounded-xl bg-eq-soft text-eq text-xs font-semibold btn-tactile"
      >
        Ir para exercícios guiados →
      </button>
    </div>
  );
}

import type { ConfidenceLevel } from '@/lib/storage';

interface Props {
  value: ConfidenceLevel | null;
  onChange: (level: ConfidenceLevel) => void;
  disabled?: boolean;
}

const LEVELS: Array<{ key: ConfidenceLevel; label: string; hint: string }> = [
  { key: 'low', label: 'Baixa', hint: 'Chute' },
  { key: 'medium', label: 'Média', hint: 'Acho que sim' },
  { key: 'high', label: 'Alta', hint: 'Certeza' },
];

export default function ConfidencePicker({ value, onChange, disabled = false }: Props) {
  return (
    <div className="space-y-1.5">
      <div className="font-mono text-[10.5px] uppercase tracking-wider text-muted">
        Qual é a sua certeza antes de ver a resposta?
      </div>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Nível de confiança">
        {LEVELS.map((lvl) => {
          const active = value === lvl.key;
          return (
            <button
              key={lvl.key}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={disabled}
              onClick={() => onChange(lvl.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                active
                  ? 'bg-demand-soft text-demand border-demand font-semibold'
                  : 'bg-sheet text-ink-soft border-line-strong hover:bg-panel'
              } disabled:opacity-50`}
            >
              {lvl.label} <span className="text-[10px] opacity-75">({lvl.hint})</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

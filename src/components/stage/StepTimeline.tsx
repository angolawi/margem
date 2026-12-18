interface StepItem {
  number: number;
  shortLabel: string;
}

interface Props {
  steps: StepItem[];
  currentStep: number;
  onSelect: (step: number) => void;
}

export default function StepTimeline({ steps, currentStep, onSelect }: Props) {
  return (
    <div className="rounded-xl bg-sheet border border-line px-3 py-2.5">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
          Nesta lição
        </span>
        <span className="font-mono text-[11px] text-muted tabular-nums">
          Passo {currentStep} de {steps.length}
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <ol className="flex items-start justify-between min-w-[460px] gap-1 relative">
          {steps.map((s, idx) => {
            const active = s.number === currentStep;
            const passed = s.number < currentStep;
            return (
              <li key={s.number} className="flex-1 flex flex-col items-center relative">
                {idx < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-3 left-1/2 w-full h-[2px] ${
                      passed ? 'bg-eq' : 'bg-line'
                    }`}
                  />
                )}
                <button
                  type="button"
                  onClick={() => onSelect(s.number)}
                  aria-current={active ? 'step' : undefined}
                  aria-label={`Ir para passo ${s.number}: ${s.shortLabel}`}
                  className={`relative z-10 w-6 h-6 rounded-full font-mono text-[11px] font-semibold flex items-center justify-center transition-all ${
                    active
                      ? 'bg-eq-soft text-eq border-2 border-ink scale-110 shadow-sm'
                      : passed
                        ? 'bg-eq text-white border border-eq'
                        : 'bg-sheet text-muted border border-line-strong hover:border-ink hover:text-ink'
                  }`}
                >
                  {s.number}
                </button>
                <span
                  className={`mt-1 text-[10px] text-center leading-tight max-w-[60px] ${
                    active ? 'font-semibold text-ink' : 'text-muted'
                  }`}
                >
                  {s.shortLabel}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckSquare, HelpCircle, Lightbulb, Square } from 'lucide-react';
import type { DiagramStep } from '@/data/lessonTypes';

interface Props {
  step: DiagramStep;
  totalSteps: number;
  nextStepTitle?: string;
  youWillLearn: string[];
  unlockedLearn: number;
  onPrev: () => void;
  onNext: () => void;
  savedNote?: string;
  onSaveNote?: (text: string) => void;
  nextStageLabel?: string;
  onNextStage?: () => void;
  lockedByGate?: boolean;
}

const TAG_STYLE: Record<DiagramStep['tag'], string> = {
  CONTEXTO: 'bg-panel text-ink-soft border-line-strong',
  CONCEITO: 'bg-demand-soft text-demand border-demand-line',
  DESEQUILÍBRIO: 'bg-danger-soft text-danger border-danger-line',
  EQUILÍBRIO: 'bg-eq-soft text-eq border-eq-line',
  CHOQUE: 'bg-warn-soft text-warn border-warn-line',
  FÓRMULA: 'bg-supply-soft text-supply border-supply-line',
};

export default function GuidePanel({
  step,
  totalSteps,
  nextStepTitle,
  youWillLearn,
  unlockedLearn,
  onPrev,
  onNext,
  savedNote = '',
  onSaveNote,
  nextStageLabel = 'Ir para Brinque',
  onNextStage,
  lockedByGate = false,
}: Props) {
  const [showHint, setShowHint] = useState(false);
  const [note, setNote] = useState(savedNote);
  const isFirst = step.number === 1;
  const isLast = step.number === totalSteps;

  return (
    <div className="flex flex-col gap-3">
      {/* Main guide card */}
      <div className="card-sheet p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-muted tabular-nums">
            PASSO {step.number} / {totalSteps}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full border font-mono text-[9.5px] font-semibold tracking-wider ${TAG_STYLE[step.tag]}`}
          >
            {step.tag}
          </span>
        </div>

        <h2 className="font-display text-xl font-bold text-ink leading-snug">{step.title}</h2>

        {lockedByGate ? (
          <div className="rounded-xl bg-warn-soft/50 border border-warn-line p-3.5 text-xs text-ink-soft leading-relaxed">
            <strong className="text-warn font-semibold block mb-1">Explicação oculta</strong>
            Faça sua previsão antes de revelar o gráfico e a explicação deste passo — tentar prever
            primeiro fortalece a retenção.
          </div>
        ) : (
          <>
            <div className="space-y-2 text-[13.5px] leading-relaxed text-ink-soft">
              {step.body.map((sentence, idx) => (
                <p key={idx}>{sentence}</p>
              ))}
            </div>

            {step.keyIdea && (
              <div className="rounded-xl bg-demand-soft/55 border border-demand-line p-3 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-demand shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed text-ink-soft">
                  <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-demand mb-0.5">
                    {step.keyIdea.label}
                  </div>
                  {step.keyIdea.text}
                </div>
              </div>
            )}

            {step.changes && step.changes.length > 0 && (
              <div className="pt-2 border-t border-line space-y-1.5">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                  O que mudou
                </div>
                <ul className="space-y-1">
                  {step.changes.map((c, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-xs text-ink-soft">
                      <span
                        className={`w-4 h-4 rounded font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          c.kind === 'add'
                            ? 'bg-eq-soft text-eq'
                            : c.kind === 'remove'
                              ? 'bg-danger-soft text-danger'
                              : 'bg-warn-soft text-warn'
                        }`}
                      >
                        {c.kind === 'add' ? '+' : c.kind === 'remove' ? '−' : '~'}
                      </span>
                      <span className="font-mono text-[11px] leading-snug tabular-nums">{c.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {step.selfExplain && (
              <div className="rounded-xl bg-warn-soft/45 border border-warn-line p-3 space-y-2">
                <div className="flex items-start gap-1.5 text-xs font-semibold text-warn">
                  <HelpCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{step.selfExplain.question}</span>
                </div>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => {
                    setNote(e.target.value);
                    onSaveNote?.(e.target.value);
                  }}
                  placeholder="Escreva uma frase rápida com sua explicação (opcional)…"
                  className="w-full rounded-lg bg-sheet border border-line px-2.5 py-1.5 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-warn"
                />
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="text-[11px] font-medium text-warn underline underline-offset-2"
                >
                  {showHint ? 'Esconder pista' : 'Ver explicação-modelo'}
                </button>
                {showHint && <p className="text-xs text-ink-soft leading-relaxed">{step.selfExplain.hint}</p>}
              </div>
            )}
          </>
        )}

        {/* Desktop Prev / Next controls */}
        <div className="hidden lg:flex items-center gap-2 pt-2 border-t border-line">
          <button
            type="button"
            disabled={isFirst}
            onClick={onPrev}
            className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-sheet text-ink text-xs font-medium btn-tactile"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Voltar
          </button>

          {isLast && onNextStage ? (
            <button
              type="button"
              onClick={onNextStage}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-eq-soft text-eq text-xs font-semibold btn-tactile"
            >
              <span>{nextStageLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={isLast}
              onClick={onNext}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-eq-soft text-eq text-xs font-semibold btn-tactile truncate"
            >
              <span className="truncate">
                Próximo{nextStepTitle ? `: ${nextStepTitle}` : ''}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>
      </div>

      {/* Auto-checking learning goals card */}
      <div className="hidden sm:block card-sheet p-3.5 space-y-2">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
          Você vai aprender
        </div>
        <ul className="space-y-1.5">
          {youWillLearn.map((item, idx) => {
            const checked = idx <= unlockedLearn;
            return (
              <li
                key={idx}
                className={`flex items-start gap-2 text-xs leading-snug ${
                  checked ? 'text-ink' : 'text-muted'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-3.5 h-3.5 text-eq shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-3.5 h-3.5 text-line-strong shrink-0 mt-0.5" />
                )}
                <span>{item}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

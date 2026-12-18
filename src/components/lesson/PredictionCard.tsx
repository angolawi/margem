import { useState } from 'react';
import { CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import type { InlinePrediction } from '@/data/lessonTypes';
import type { ConfidenceLevel } from '@/lib/storage';
import ConfidencePicker from './ConfidencePicker';

interface Props {
  prediction: InlinePrediction;
  compact?: boolean;
  onResolved: (result: { optionId: string; correct: boolean; confidence: ConfidenceLevel }) => void;
  onSkip?: () => void;
  ctaLabel?: string;
  onContinue?: () => void;
}

export default function PredictionCard({
  prediction,
  compact = false,
  onResolved,
  onSkip,
  ctaLabel = 'Continuar',
  onContinue,
}: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const chosen = prediction.options.find((o) => o.id === selected);
  const correctOpt = prediction.options.find((o) => o.correct);

  const handleSubmit = () => {
    if (!selected || !confidence || !chosen) return;
    setSubmitted(true);
    onResolved({ optionId: selected, correct: chosen.correct, confidence });
  };

  return (
    <div className={compact ? 'space-y-3' : 'card-sheet p-5 sm:p-7 max-w-2xl mx-auto space-y-5'}>
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warn-soft border border-warn-line text-warn font-mono text-[10.5px] font-semibold uppercase tracking-wider">
          <Sparkles className="w-3 h-3" />
          Preveja antes de ver
        </span>
        {onSkip && !submitted && (
          <button
            type="button"
            onClick={onSkip}
            className="text-xs text-muted hover:text-ink underline underline-offset-2"
          >
            Pular previsão
          </button>
        )}
      </div>

      <p className={compact ? 'text-sm font-medium text-ink leading-snug' : 'font-display text-xl sm:text-2xl font-semibold text-ink leading-snug'}>
        {prediction.question}
      </p>

      <div className="space-y-2">
        {prediction.options.map((opt) => {
          const isSelected = selected === opt.id;
          let cls = 'bg-sheet border-line-strong hover:bg-panel text-ink-soft';
          if (submitted) {
            if (opt.correct) cls = 'bg-eq-soft border-eq text-eq font-medium';
            else if (isSelected && !opt.correct) cls = 'bg-danger-soft border-danger text-danger';
            else cls = 'bg-sheet border-line text-muted opacity-70';
          } else if (isSelected) {
            cls = 'bg-demand-soft border-demand text-demand font-medium';
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={submitted}
              onClick={() => setSelected(opt.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm flex items-start justify-between gap-2 transition-colors ${cls}`}
            >
              <span>{opt.label}</span>
              {submitted && opt.correct && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-eq" />}
              {submitted && isSelected && !opt.correct && (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-danger" />
              )}
            </button>
          );
        })}
      </div>

      {!submitted ? (
        <div className="pt-2 space-y-3 border-t border-line">
          <ConfidencePicker value={confidence} onChange={setConfidence} />
          <button
            type="button"
            disabled={!selected || !confidence}
            onClick={handleSubmit}
            className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
          >
            Revelar resposta
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div
            role="status"
            className={`rounded-xl border p-3.5 text-sm space-y-1.5 ${
              chosen?.correct
                ? 'bg-eq-soft/70 border-eq-line text-ink'
                : 'bg-danger-soft/70 border-danger-line text-ink'
            }`}
          >
            <div className="font-semibold">
              {chosen?.correct
                ? 'Boa intuição! Você acertou.'
                : confidence === 'high'
                  ? 'Atenção: você estava confiante, mas errou — ótimo momento para recalibrar.'
                  : 'Não foi dessa vez — errar tentando ativa a memória!'}
            </div>
            {!chosen?.correct && chosen?.whyWrong && (
              <p className="text-ink-soft">
                <strong className="font-semibold">Por que não:</strong> {chosen.whyWrong}
              </p>
            )}
            <p className="text-ink-soft">
              <strong className="font-semibold">Raciocínio:</strong> {chosen?.reasoning ?? correctOpt?.reasoning}
            </p>
          </div>

          {onContinue && (
            <button
              type="button"
              onClick={onContinue}
              className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
            >
              {ctaLabel} →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

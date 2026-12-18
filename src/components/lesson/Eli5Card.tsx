import { useState } from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';
import type { LessonData } from '@/data/lessonTypes';

interface Props {
  eli5: LessonData['eli5'];
  onContinue: () => void;
}

export default function Eli5Card({ eli5, onContinue }: Props) {
  const [deep, setDeep] = useState(false);

  return (
    <div className="card-sheet p-5 sm:p-7 max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-eq-soft border border-eq-line text-eq font-mono text-[10.5px] font-semibold uppercase tracking-wider">
          <BookOpen className="w-3 h-3" />
          ELI5 · Em português simples
        </span>
        <button
          type="button"
          onClick={() => setDeep((d) => !d)}
          aria-expanded={deep}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-demand-line bg-demand-soft text-demand text-xs font-semibold hover:opacity-90 transition-opacity"
        >
          <GraduationCap className="w-3.5 h-3.5" />
          {deep ? 'Ocultar nível técnico' : 'Aprofundar'}
        </button>
      </div>

      <h2 className="font-display text-2xl font-bold text-ink">A ideia central em 5 frases</h2>

      <div className="space-y-2.5 text-[15px] leading-relaxed text-ink-soft">
        {eli5.analogy.map((sentence, idx) => (
          <p key={idx}>{sentence}</p>
        ))}
      </div>

      {deep && (
        <div className="rounded-xl bg-demand-soft/50 border border-demand-line p-4 space-y-2.5">
          <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-demand">
            Camada técnica
          </div>
          {eli5.technical.map((para, idx) => (
            <p key={idx} className="text-sm text-ink-soft leading-relaxed">
              {para}
            </p>
          ))}
          {eli5.formula && (
            <div className="mt-2 px-3 py-2 rounded-lg bg-sheet border border-demand-line font-mono text-xs text-demand font-semibold tabular-nums overflow-x-auto">
              {eli5.formula}
            </div>
          )}
        </div>
      )}

      <div className="pt-2 border-t border-line flex justify-end">
        <button
          type="button"
          onClick={onContinue}
          className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
        >
          Abrir diagrama passo a passo →
        </button>
      </div>
    </div>
  );
}

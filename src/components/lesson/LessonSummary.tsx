import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, RotateCw } from 'lucide-react';
import { loadState } from '@/lib/storage';
import type { Sm2Card } from '@/lib/sm2';

interface Props {
  lessonSlug: string;
  summary: [string, string, string];
  onMarkComplete: () => void;
}

function formatBrDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

export default function LessonSummary({ lessonSlug, summary, onMarkComplete }: Props) {
  const [cards, setCards] = useState<Sm2Card[]>([]);

  useEffect(() => {
    onMarkComplete();
    const sync = () => {
      const all = Object.values(loadState().cards).filter((c) => c.lessonSlug === lessonSlug);
      setCards(all.sort((a, b) => a.dueDate.localeCompare(b.dueDate)));
    };
    sync();
    window.addEventListener('margem:state-changed', sync);
    return () => window.removeEventListener('margem:state-changed', sync);
  }, [lessonSlug]);

  return (
    <div className="card-sheet p-5 sm:p-7 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-eq-soft border border-eq-line text-eq flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-eq">
            Lição concluída
          </span>
          <h2 className="font-display text-2xl font-bold text-ink">Resumo em 3 pontos</h2>
        </div>
      </div>

      <ol className="space-y-3">
        {summary.map((point, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 rounded-xl bg-panel/60 border border-line p-3.5 text-sm text-ink-soft leading-relaxed"
          >
            <span className="w-6 h-6 rounded-full bg-eq text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
              {idx + 1}
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ol>

      <div className="rounded-xl bg-demand-soft/45 border border-demand-line p-4 space-y-2.5">
        <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-demand">
          <Calendar className="w-3.5 h-3.5" />
          Revisões espaçadas agendadas (SM-2)
        </div>
        {cards.length === 0 ? (
          <p className="text-xs text-muted">
            Os cartões de revisão serão exibidos aqui assim que você responder ao quiz ou salvar seu texto Feynman.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {cards.map((c) => (
              <li
                key={c.id}
                className="flex items-center justify-between text-xs bg-sheet rounded-lg px-3 py-1.5 border border-line"
              >
                <span className="font-medium text-ink-soft">
                  {c.kind === 'feynman' ? 'Reescrita Feynman' : `Recuperação (${c.id})`}
                </span>
                <span className="font-mono text-[11px] text-demand tabular-nums">
                  {formatBrDate(c.dueDate)} (em {c.intervalDays}d)
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 flex-wrap pt-2 border-t border-line">
        <a
          href="/revisao"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sheet text-ink text-sm font-medium border border-line-strong hover:bg-panel"
        >
          <RotateCw className="w-4 h-4" />
          Ver fila de revisão
        </a>
        <a
          href="/"
          className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
        >
          Voltar para a trilha →
        </a>
      </div>
    </div>
  );
}

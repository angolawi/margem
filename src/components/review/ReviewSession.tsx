import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, RotateCw, Shuffle } from 'lucide-react';
import { loadState, updateState, type ConfidenceLevel } from '@/lib/storage';
import { buildInterleavedQueue } from '@/lib/reviewQueue';
import { reviewSm2Card, toDateKey, type ReviewQuality, type Sm2Card } from '@/lib/sm2';
import { getLessonData } from '@/data/lessons';
import { resolveContentSource, resolveQuizQuestionAnywhere } from '@/data/theory';
import ConfidencePicker from '@/components/lesson/ConfidencePicker';
import FeynmanBox from '@/components/lesson/FeynmanBox';

function formatBrDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

export default function ReviewSession() {
  const [queue, setQueue] = useState<Sm2Card[]>([]);
  const [allCards, setAllCards] = useState<Sm2Card[]>([]);
  const [idx, setIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);
  const [revealed, setRevealed] = useState(false);

  const loadQueue = (includeFuture = false) => {
    const st = loadState();
    const list = Object.values(st.cards);
    setAllCards(list);
    if (includeFuture) {
      setQueue(buildInterleavedQueue(list, '9999-12-31', 10));
    } else {
      setQueue(buildInterleavedQueue(list, toDateKey(), 15));
    }
    setIdx(0);
    setSelectedOpt(null);
    setConfidence(null);
    setRevealed(false);
  };

  useEffect(() => {
    loadQueue(false);
  }, []);

  const card = queue[idx];

  const handleGrade = (quality: ReviewQuality) => {
    if (!card) return;
    const q = resolveQuizQuestionAnywhere(card.lessonSlug, card.id);
    const correct = quality >= 3;

    updateState((prev) => {
      const updated = reviewSm2Card(card, quality);
      const attempts =
        confidence && q
          ? [
              ...prev.attempts,
              {
                id: `rev-${card.id}-${Date.now()}`,
                itemId: card.id,
                lessonSlug: card.lessonSlug,
                prompt: q.prompt,
                confidence,
                correct,
                timestamp: new Date().toISOString(),
              },
            ].slice(-200)
          : prev.attempts;
      return {
        ...prev,
        attempts,
        cards: { ...prev.cards, [card.id]: updated },
      };
    });

    setIdx((i) => i + 1);
    setSelectedOpt(null);
    setConfidence(null);
    setRevealed(false);
  };

  if (allCards.length === 0) {
    return (
      <div className="card-sheet p-7 max-w-xl mx-auto text-center space-y-4">
        <RotateCw className="w-10 h-10 text-muted mx-auto" />
        <h1 className="font-display text-2xl font-bold text-ink">Sua fila de revisão está vazia</h1>
        <p className="text-sm text-ink-soft leading-relaxed">
          Conclua o mini quiz ou escreva sua explicação Feynman na lição de{' '}
          <strong>Oferta e demanda</strong> para agendar automaticamente seus primeiros cartões de
          repetição espaçada (SM-2).
        </p>
        <a
          href="/licao/oferta-e-demanda"
          className="inline-flex px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
        >
          Ir para Oferta e demanda →
        </a>
      </div>
    );
  }

  if (!card) {
    const upcoming = [...allCards].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 6);
    return (
      <div className="card-sheet p-7 max-w-xl mx-auto space-y-5">
        <div className="text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-eq mx-auto" />
          <h1 className="font-display text-2xl font-bold text-ink">Tudo em dia por hoje!</h1>
          <p className="text-sm text-ink-soft">
            Não há itens vencidos na sua fila. O algoritmo SM-2 intercalará micro e macro conforme
            novas datas chegarem.
          </p>
        </div>

        <div className="rounded-xl bg-panel/60 border border-line p-4 space-y-2">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-muted">
            <Calendar className="w-3.5 h-3.5" /> Próximas revisões
          </div>
          <ul className="space-y-1.5 text-xs">
            {upcoming.map((c) => (
              <li
                key={c.id}
                className="flex items-center justify-between bg-sheet rounded-lg px-3 py-1.5 border border-line"
              >
                <span className="text-ink-soft">
                  {resolveContentSource(c.lessonSlug).title} ·{' '}
                  <strong className="font-mono">{c.kind}</strong>
                </span>
                <span className="font-mono text-demand tabular-nums">{formatBrDate(c.dueDate)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => loadQueue(true)}
            className="px-4 py-2 rounded-xl bg-sheet border border-line-strong text-ink text-xs font-semibold hover:bg-panel"
          >
            Praticar agora mesmo (adiantar fila)
          </button>
        </div>
      </div>
    );
  }

  const lesson = getLessonData(card.lessonSlug);
  const sourceInfo = resolveContentSource(card.lessonSlug);

  if (card.kind === 'feynman' && lesson) {
    return (
      <div className="space-y-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between text-xs font-mono text-muted">
          <span className="inline-flex items-center gap-1">
            <Shuffle className="w-3.5 h-3.5" /> Intercalada · {card.domain.toUpperCase()} · {sourceInfo.title}
          </span>
          <span>
            {idx + 1} / {queue.length}
          </span>
        </div>
        <FeynmanBox
          lessonSlug={lesson.slug}
          domain={lesson.domain}
          feynman={lesson.feynman}
          isRewrite
        />
        <div className="card-sheet p-4 max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-muted">Como foi reescrever sem olhar?</span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { q: 1 as ReviewQuality, label: 'Esqueci (1d)', cls: 'bg-danger-soft text-danger border-danger-line' },
              { q: 3 as ReviewQuality, label: 'Difícil', cls: 'bg-warn-soft text-warn border-warn-line' },
              { q: 4 as ReviewQuality, label: 'Bom', cls: 'bg-demand-soft text-demand border-demand-line' },
              { q: 5 as ReviewQuality, label: 'Fácil', cls: 'bg-eq-soft text-eq border-eq-line' },
            ].map((b) => (
              <button
                key={b.q}
                type="button"
                onClick={() => handleGrade(b.q)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${b.cls}`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const question = resolveQuizQuestionAnywhere(card.lessonSlug, card.id);
  const chosen = question?.options?.find((o) => o.id === selectedOpt);

  return (
    <div className="card-sheet p-5 sm:p-7 max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-2 flex-wrap font-mono text-[10.5px] text-muted">
        <span className="inline-flex items-center gap-1 uppercase">
          <Shuffle className="w-3 h-3" /> {card.domain} · {sourceInfo.title}
        </span>
        <span className="tabular-nums">
          Item {idx + 1} de {queue.length} · rep {card.repetitions} · ease {card.easeFactor}
        </span>
      </div>

      {question ? (
        <>
          <p className="text-base font-semibold text-ink leading-snug">{question.prompt}</p>

          {question.kind === 'mcq' && question.options && (
            <div className="space-y-2">
              {question.options.map((opt) => {
                const isSel = selectedOpt === opt.id;
                let cls = 'bg-sheet border-line-strong hover:bg-panel text-ink-soft';
                if (revealed) {
                  if (opt.correct) cls = 'bg-eq-soft border-eq text-eq font-medium';
                  else if (isSel) cls = 'bg-danger-soft border-danger text-danger';
                  else cls = 'bg-sheet border-line text-muted opacity-65';
                } else if (isSel) {
                  cls = 'bg-demand-soft border-demand text-demand font-medium';
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={revealed}
                    onClick={() => setSelectedOpt(opt.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm ${cls}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {!revealed ? (
            <div className="pt-2 border-t border-line space-y-3">
              <ConfidencePicker value={confidence} onChange={setConfidence} />
              <button
                type="button"
                disabled={!confidence || (question.kind === 'mcq' && !selectedOpt)}
                onClick={() => setRevealed(true)}
                className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
              >
                Mostrar resposta
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-panel/70 border border-line p-3.5 text-sm space-y-1.5">
                {question.kind === 'mcq' && chosen ? (
                  <>
                    <div className="font-semibold text-ink">
                      {chosen.correct ? 'Acertou!' : 'Errou — compare o raciocínio:'}
                    </div>
                    {!chosen.correct && chosen.whyWrong && (
                      <p className="text-ink-soft">{chosen.whyWrong}</p>
                    )}
                    <p className="text-ink-soft">{chosen.reasoning}</p>
                  </>
                ) : (
                  <p className="text-ink-soft">{question.sampleAnswer}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-muted">
                  Avalie sua lembrança (agendamento SM-2)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { q: 1 as ReviewQuality, label: 'Errei (1 dia)', cls: 'bg-danger-soft text-danger border-danger-line' },
                    { q: 3 as ReviewQuality, label: 'Com esforço', cls: 'bg-warn-soft text-warn border-warn-line' },
                    { q: 4 as ReviewQuality, label: 'Bom', cls: 'bg-demand-soft text-demand border-demand-line' },
                    { q: 5 as ReviewQuality, label: 'Fácil', cls: 'bg-eq-soft text-eq border-eq-line' },
                  ].map((b) => (
                    <button
                      key={b.q}
                      type="button"
                      onClick={() => handleGrade(b.q)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${b.cls}`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-muted">Cartão #{card.id}</p>
          <button
            type="button"
            onClick={() => handleGrade(4)}
            className="px-3 py-1.5 rounded-lg bg-eq-soft text-eq text-xs font-semibold"
          >
            Marcar como revisado
          </button>
        </div>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { Domain } from '@/data/curriculum';
import type { TheoryQuestion } from '@/data/theoryTypes';
import ConfidencePicker from '@/components/lesson/ConfidencePicker';
import { updateState, type ConfidenceLevel } from '@/lib/storage';
import { createSm2Card, reviewSm2Card, type ReviewQuality } from '@/lib/sm2';

interface Props {
  chapterSlug: string;
  domain: Domain;
  questions: TheoryQuestion[];
}

interface QuestionAttemptState {
  selectedOptionId: string | null;
  confidence: ConfidenceLevel | null;
  submitted: boolean;
  consultOnly: boolean;
  scheduledSm2: boolean;
}

export default function CommentedQuestions({ chapterSlug, domain, questions }: Props) {
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [states, setStates] = useState<Record<string, QuestionAttemptState>>({});

  const topics = useMemo(() => {
    const s = new Set<string>();
    for (const q of questions) s.add(q.topic);
    return Array.from(s);
  }, [questions]);

  const visibleQuestions = useMemo(
    () => (topicFilter === 'all' ? questions : questions.filter((q) => q.topic === topicFilter)),
    [questions, topicFilter],
  );

  const answeredCount = useMemo(
    () => questions.filter((q) => states[q.id]?.submitted && !states[q.id]?.consultOnly).length,
    [questions, states],
  );

  const getQState = (id: string): QuestionAttemptState =>
    states[id] ?? {
      selectedOptionId: null,
      confidence: null,
      submitted: false,
      consultOnly: false,
      scheduledSm2: false,
    };

  const patchQState = (id: string, patch: Partial<QuestionAttemptState>) => {
    setStates((prev) => ({
      ...prev,
      [id]: { ...getQState(id), ...patch },
    }));
  };

  const handleConfirm = (q: TheoryQuestion) => {
    const st = getQState(q.id);
    if (!st.selectedOptionId || !st.confidence) return;
    const chosen = q.options.find((o) => o.id === st.selectedOptionId);
    if (!chosen) return;
    const correct = chosen.correct;
    const confidence = st.confidence;

    updateState((prev) => {
      const attempt = {
        id: `${q.id}-${Date.now()}`,
        itemId: q.id,
        lessonSlug: chapterSlug,
        prompt: q.prompt,
        confidence,
        correct,
        timestamp: new Date().toISOString(),
      };
      const quality: ReviewQuality = correct
        ? confidence === 'high'
          ? 5
          : confidence === 'medium'
            ? 4
            : 3
        : confidence === 'high'
          ? 1
          : 2;
      const base =
        prev.cards[q.id] ??
        createSm2Card({ id: q.id, lessonSlug: chapterSlug, domain, kind: 'quiz' }, undefined, 0);
      return {
        ...prev,
        cards: {
          ...prev.cards,
          [q.id]: reviewSm2Card(base, quality),
        },
        attempts: [...prev.attempts, attempt].slice(-200),
      };
    });

    patchQState(q.id, { submitted: true, consultOnly: false, scheduledSm2: true });
  };

  const handleConsultOnly = (q: TheoryQuestion) => {
    patchQState(q.id, { submitted: true, consultOnly: true });
  };

  const handleReset = (q: TheoryQuestion) => {
    patchQState(q.id, {
      selectedOptionId: null,
      confidence: null,
      submitted: false,
      consultOnly: false,
    });
  };

  return (
    <section id="questoes-comentadas" className="space-y-5 scroll-mt-20">
      <div className="card-sheet p-5 sm:p-6 space-y-3 border-l-4 border-l-supply">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-supply-soft border border-supply-line text-supply font-mono text-[10.5px] font-semibold uppercase tracking-wider">
            <BookOpenCheck className="w-3.5 h-3.5" />
            Questões Clássicas Resolvidas e Comentadas
          </span>
          <span className="font-mono text-xs text-muted tabular-nums">
            Praticadas com SM-2: <strong className="text-ink">{answeredCount}</strong> / {questions.length}
          </span>
        </div>

        <h2 className="font-display text-2xl font-bold text-ink">
          Fixação rigorosa alternativa por alternativa
        </h2>
        <p className="text-sm text-ink-soft leading-relaxed">
          Teste sua compreensão escolhendo uma alternativa e seu nível de confiança (o item entra
          automaticamente na sua fila de repetição espaçada <strong>/revisao</strong>), ou clique em{' '}
          <em>Consultar gabarito comentado</em> para estudar a dissecação completa de cada opção no
          estilo do <em>Livro do Mestre</em> de Vasconcellos.
        </p>

        {topics.length > 1 && (
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            <button
              type="button"
              onClick={() => setTopicFilter('all')}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border transition-colors ${
                topicFilter === 'all'
                  ? 'bg-ink text-sheet border-ink font-semibold'
                  : 'bg-sheet text-ink-soft border-line hover:bg-panel'
              }`}
            >
              Todas ({questions.length})
            </button>
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopicFilter(t)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border transition-colors ${
                  topicFilter === t
                    ? 'bg-demand-soft text-demand border-demand-line font-semibold'
                    : 'bg-sheet text-ink-soft border-line hover:bg-panel'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {visibleQuestions.map((q) => {
          const st = getQState(q.id);
          const chosen = q.options.find((o) => o.id === st.selectedOptionId);

          return (
            <article key={q.id} className="card-sheet p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-ink text-sheet">
                    Questão {String(q.number).padStart(2, '0')}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-panel border border-line font-mono text-[10.5px] text-ink-soft">
                    {q.topic}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-supply-soft border border-supply-line font-mono text-[10.5px] text-supply font-semibold">
                    <Award className="w-3 h-3" />
                    {q.sourceLabel}
                  </span>
                </div>

                {st.scheduledSm2 && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-eq font-semibold">
                    <Sparkles className="w-3 h-3" /> Agendada no SM-2
                  </span>
                )}
              </div>

              <p className="text-[15px] sm:text-base font-semibold text-ink leading-relaxed">
                {q.prompt}
              </p>

              {/* Options */}
              <div className="space-y-2">
                {q.options.map((opt) => {
                  const isSel = st.selectedOptionId === opt.id;
                  let cls = 'bg-sheet border-line-strong hover:bg-panel text-ink-soft';
                  if (st.submitted) {
                    if (opt.correct) cls = 'bg-eq-soft border-eq text-eq font-semibold';
                    else if (isSel && !st.consultOnly)
                      cls = 'bg-danger-soft border-danger text-danger font-medium';
                    else cls = 'bg-sheet border-line text-ink-soft opacity-85';
                  } else if (isSel) {
                    cls = 'bg-demand-soft border-demand text-demand font-semibold';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={st.submitted}
                      onClick={() => patchQState(q.id, { selectedOptionId: opt.id })}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm flex items-start justify-between gap-3 transition-colors ${cls}`}
                    >
                      <span className="leading-snug">
                        <strong className="font-mono mr-2">{opt.letter})</strong>
                        {opt.label}
                      </span>
                      {st.submitted && opt.correct && (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-eq" />
                      )}
                      {st.submitted && isSel && !st.consultOnly && !opt.correct && (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-danger" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Action bar or Full Solution */}
              {!st.submitted ? (
                <div className="pt-3 border-t border-line space-y-3">
                  <ConfidencePicker
                    value={st.confidence}
                    onChange={(c) => patchQState(q.id, { confidence: c })}
                  />
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <button
                      type="button"
                      disabled={!st.selectedOptionId || !st.confidence}
                      onClick={() => handleConfirm(q)}
                      className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-xs sm:text-sm font-semibold btn-tactile"
                    >
                      Confirmar resposta e agendar revisão
                    </button>
                    <button
                      type="button"
                      onClick={() => handleConsultOnly(q)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sheet border border-line-strong text-xs font-medium text-ink-soft hover:bg-panel hover:text-ink transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Consultar gabarito comentado
                    </button>
                  </div>
                </div>
              ) : (
                <div className="pt-3 border-t border-line space-y-3.5">
                  {/* Master Solution Box */}
                  <div
                    role="status"
                    className={`rounded-xl border p-4 text-sm space-y-1.5 ${
                      st.consultOnly
                        ? 'bg-demand-soft/45 border-demand-line'
                        : chosen?.correct
                          ? 'bg-eq-soft/65 border-eq-line'
                          : 'bg-danger-soft/65 border-danger-line'
                    }`}
                  >
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                      {st.consultOnly
                        ? 'Resolução Comentada (Modo Estudo)'
                        : chosen?.correct
                          ? 'Resposta Correta — Agendada na repetição espaçada!'
                          : st.confidence === 'high'
                            ? 'Incorreta com confiança alta — Registrada na calibração!'
                            : 'Incorreta — Compare a síntese e cada alternativa abaixo'}
                    </div>
                    <p className="text-ink-soft leading-relaxed">{q.masterSolution}</p>
                  </div>

                  {/* Option-by-option breakdown */}
                  <div className="rounded-xl bg-paper/75 border border-line p-4 space-y-2.5">
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted">
                      Análise alternativa por alternativa
                    </div>
                    <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed">
                      {q.options.map((opt) => (
                        <li
                          key={opt.id}
                          className={`rounded-lg px-3 py-2 border ${
                            opt.correct
                              ? 'bg-eq-soft/45 border-eq-line text-ink'
                              : 'bg-sheet border-line text-ink-soft'
                          }`}
                        >
                          <span
                            className={`font-mono font-bold mr-1.5 ${
                              opt.correct ? 'text-eq' : 'text-danger'
                            }`}
                          >
                            Alternativa {opt.letter}):
                          </span>
                          {opt.commentary}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleReset(q)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sheet border border-line-strong text-xs font-medium text-ink-soft hover:bg-panel"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Ocultar resolução e tentar novamente
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

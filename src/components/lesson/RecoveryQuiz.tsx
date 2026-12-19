import { useMemo, useState } from 'react';
import { Award, Brain, CheckCircle2, XCircle } from 'lucide-react';
import type { QuizQuestion } from '@/data/lessonTypes';
import type { ConfidenceLevel } from '@/lib/storage';
import ConfidencePicker from './ConfidencePicker';

interface Props {
  questions: QuizQuestion[];
  onAttempt: (q: QuizQuestion, correct: boolean, confidence: ConfidenceLevel) => void;
  onContinue: () => void;
}

export default function RecoveryQuiz({ questions, onAttempt, onContinue }: Props) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [openText, setOpenText] = useState('');
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [openSelfGrade, setOpenSelfGrade] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [modeFilter, setModeFilter] = useState<'all' | 'conceitual' | 'fgv'>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');

  const hasFgv = useMemo(() => questions.some((item) => Boolean(item.source)), [questions]);
  const topics = useMemo(() => {
    const set = new Set<string>();
    for (const item of questions) {
      if (item.topic) set.add(item.topic);
    }
    return Array.from(set);
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((item) => {
      if (modeFilter === 'fgv' && !item.source) return false;
      if (modeFilter === 'conceitual' && item.source) return false;
      if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
      return true;
    });
  }, [questions, modeFilter, topicFilter]);

  const q = filteredQuestions[idx];
  const finished = idx >= filteredQuestions.length;

  const resetQuestion = () => {
    setSelected(null);
    setOpenText('');
    setConfidence(null);
    setSubmitted(false);
    setOpenSelfGrade(null);
  };

  const applyFilter = (nextMode: 'all' | 'conceitual' | 'fgv', nextTopic: string) => {
    setModeFilter(nextMode);
    setTopicFilter(nextTopic);
    setIdx(0);
    setScore(0);
    resetQuestion();
  };

  if (finished || !q) {
    return (
      <div className="card-sheet p-6 max-w-2xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-eq-soft text-eq border border-eq-line mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h2 className="font-display text-2xl font-bold text-ink">Mini quiz concluído!</h2>
        <p className="text-sm text-ink-soft">
          Você acertou{' '}
          <strong className="font-mono text-eq">
            {score} / {filteredQuestions.length}
          </strong>{' '}
          e seus itens foram agendados na fila de repetição espaçada (SM-2).
        </p>
        <div className="flex items-center justify-center gap-2 pt-2 flex-wrap">
          {modeFilter !== 'all' || topicFilter !== 'all' ? (
            <button
              type="button"
              onClick={() => applyFilter('all', 'all')}
              className="px-4 py-2 rounded-xl bg-sheet text-ink text-sm font-medium border border-line-strong hover:bg-panel"
            >
              Ver todas as questões
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setIdx(0);
              setScore(0);
              resetQuestion();
            }}
            className="px-4 py-2 rounded-xl bg-sheet text-ink text-sm font-medium border border-line-strong hover:bg-panel"
          >
            Refazer quiz
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
          >
            Ver equívocos comuns →
          </button>
        </div>
      </div>
    );
  }

  const chosen = q.options?.find((o) => o.id === selected);

  const submitMcq = () => {
    if (!selected || !confidence || !chosen) return;
    setSubmitted(true);
    if (chosen.correct) setScore((s) => s + 1);
    onAttempt(q, chosen.correct, confidence);
  };

  const revealOpen = () => {
    if (!openText.trim() || !confidence) return;
    setSubmitted(true);
  };

  const gradeOpen = (correct: boolean) => {
    if (openSelfGrade !== null || !confidence) return;
    setOpenSelfGrade(correct);
    if (correct) setScore((s) => s + 1);
    onAttempt(q, correct, confidence);
  };

  return (
    <div className="card-sheet p-5 sm:p-7 max-w-2xl mx-auto space-y-5">
      {(hasFgv || topics.length > 0) && (
        <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-line">
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'all', label: `Todas (${questions.length})` },
              {
                id: 'conceitual',
                label: `Conceituais (${questions.filter((item) => !item.source).length})`,
              },
              {
                id: 'fgv',
                label: `Banca FGV (${questions.filter((item) => Boolean(item.source)).length})`,
              },
            ].map((tab) => {
              const active = modeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => applyFilter(tab.id as 'all' | 'conceitual' | 'fgv', topicFilter)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium border transition-colors ${
                    active
                      ? 'bg-demand-soft text-demand border-demand-line'
                      : 'bg-sheet text-ink-soft border-line hover:bg-panel'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          {topics.length > 0 && (
            <select
              aria-label="Filtrar por tema"
              value={topicFilter}
              onChange={(e) => applyFilter(modeFilter, e.target.value)}
              className="px-2.5 py-1 rounded-lg bg-sheet border border-line text-[11px] font-mono text-ink-soft focus:outline-none focus:border-demand"
            >
              <option value="all">Todos os temas</option>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-demand-soft border border-demand-line text-demand font-mono text-[10.5px] font-semibold uppercase tracking-wider">
            <Brain className="w-3 h-3" />
            Modo recuperação · sem consultar
          </span>
          {q.source && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-supply-soft border border-supply-line text-supply font-mono text-[10.5px] font-semibold">
              <Award className="w-3 h-3" />
              {q.source}
            </span>
          )}
          {q.topic && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-panel border border-line text-ink-soft font-mono text-[10.5px]">
              {q.topic}
            </span>
          )}
        </div>
        <span className="font-mono text-xs text-muted tabular-nums">
          Questão {idx + 1} de {filteredQuestions.length}
        </span>
      </div>

      <p className="text-base font-semibold text-ink leading-snug whitespace-pre-line">{q.prompt}</p>

      {q.kind === 'mcq' && q.options && (
        <div className="space-y-2">
          {q.options.map((opt) => {
            const isSel = selected === opt.id;
            let cls = 'bg-sheet border-line-strong hover:bg-panel text-ink-soft';
            if (submitted) {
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
                disabled={submitted}
                onClick={() => setSelected(opt.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm flex items-start justify-between gap-2 transition-colors ${cls}`}
              >
                <span>{opt.label}</span>
                {submitted && opt.correct && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-eq" />}
                {submitted && isSel && !opt.correct && (
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-danger" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {q.kind === 'open' && (
        <textarea
          rows={4}
          disabled={submitted}
          value={openText}
          onChange={(e) => setOpenText(e.target.value)}
          placeholder="Escreva sua resposta com suas próprias palavras antes de comparar…"
          className="w-full rounded-xl bg-paper border border-line-strong p-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-demand disabled:opacity-75"
        />
      )}

      {!submitted ? (
        <div className="pt-2 border-t border-line space-y-3">
          <ConfidencePicker value={confidence} onChange={setConfidence} />
          <button
            type="button"
            disabled={q.kind === 'mcq' ? !selected || !confidence : !openText.trim() || !confidence}
            onClick={q.kind === 'mcq' ? submitMcq : revealOpen}
            className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
          >
            {q.kind === 'mcq' ? 'Confirmar resposta' : 'Comparar com gabarito'}
          </button>
        </div>
      ) : q.kind === 'mcq' && chosen ? (
        <div className="space-y-3">
          <div
            role="status"
            className={`rounded-xl border p-3.5 text-sm space-y-1.5 ${
              chosen.correct
                ? 'bg-eq-soft/70 border-eq-line'
                : 'bg-danger-soft/70 border-danger-line'
            }`}
          >
            <div className="font-semibold text-ink">
              {chosen.correct
                ? 'Correto!'
                : confidence === 'high'
                  ? 'Confiante e errado — registrado no painel de calibração.'
                  : 'Incorreto — veja o porquê abaixo.'}
            </div>
            {!chosen.correct && chosen.whyWrong && (
              <p className="text-ink-soft">
                <strong>Por que está errada:</strong> {chosen.whyWrong}
              </p>
            )}
            <p className="text-ink-soft">
              <strong>Raciocínio:</strong> {chosen.reasoning}
            </p>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setIdx((i) => i + 1);
                resetQuestion();
              }}
              className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
            >
              {idx + 1 === filteredQuestions.length ? 'Ver resultado →' : 'Próxima questão →'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl bg-demand-soft/50 border border-demand-line p-3.5 text-sm space-y-2">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-demand">
              Resposta-modelo
            </div>
            <p className="text-ink-soft leading-relaxed">{q.sampleAnswer}</p>
            {q.rubric && (
              <ul className="list-disc pl-5 text-xs text-ink-soft space-y-0.5">
                {q.rubric.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            )}
          </div>
          {openSelfGrade === null ? (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-muted">Sua resposta cobriu os pontos principais?</span>
              <button
                type="button"
                onClick={() => gradeOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-eq-soft text-eq border border-eq-line text-xs font-semibold"
              >
                Sim, cobri bem
              </button>
              <button
                type="button"
                onClick={() => gradeOpen(false)}
                className="px-3 py-1.5 rounded-lg bg-danger-soft text-danger border border-danger-line text-xs font-semibold"
              >
                Faltou / errei
              </button>
            </div>
          ) : (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setIdx((i) => i + 1);
                  resetQuestion();
                }}
                className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
              >
                {idx + 1 === filteredQuestions.length ? 'Ver resultado →' : 'Próxima questão →'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

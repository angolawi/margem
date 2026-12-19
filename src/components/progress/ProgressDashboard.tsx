import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Download, Trash2, Upload } from 'lucide-react';
import {
  exportStateJson,
  importStateJson,
  loadState,
  resetState,
  type ConfidenceLevel,
  type UserState,
} from '@/lib/storage';
import { CURRICULUM, getLessonMeta } from '@/data/curriculum';
import { THEORY_CHAPTERS } from '@/data/theoryCatalog';
import { resolveContentSource } from '@/data/theory';
import { isDue } from '@/lib/sm2';

export default function ProgressDashboard() {
  const [state, setState] = useState<UserState | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const sync = () => setState(loadState());

  useEffect(() => {
    sync();
    window.addEventListener('margem:state-changed', sync);
    return () => window.removeEventListener('margem:state-changed', sync);
  }, []);

  if (!state) return null;

  const attempts = state.attempts;
  const totalAttempts = attempts.length;
  const totalCorrect = attempts.filter((a) => a.correct).length;
  const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const byLevel = (lvl: ConfidenceLevel) => {
    const list = attempts.filter((a) => a.confidence === lvl);
    const ok = list.filter((a) => a.correct).length;
    return { total: list.length, ok, pct: list.length ? Math.round((ok / list.length) * 100) : null };
  };

  const overconfident = attempts.filter((a) => a.confidence === 'high' && !a.correct).slice(-6).reverse();
  const dueCards = Object.values(state.cards).filter((c) => isDue(c));
  const completedLessons = CURRICULUM.filter((l) => state.lessons[l.slug]?.completed);
  const readyTheory = THEORY_CHAPTERS.filter((c) => c.status === 'ready');
  const completedTheory = readyTheory.filter((c) => state.theory[c.slug]?.completed);

  const handleExport = () => {
    const blob = new Blob([exportStateJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `margem-progresso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg('Backup JSON exportado.');
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importStateJson(text);
    setMsg(res.ok ? 'Progresso importado com sucesso!' : res.error);
    sync();
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm('Apagar todo o progresso, respostas e textos Feynman salvos neste navegador?')) {
      resetState();
      sync();
      setMsg('Progresso reiniciado.');
    }
  };

  const levels: Array<{ key: ConfidenceLevel; label: string; expected: string }> = [
    { key: 'low', label: 'Confiança baixa', expected: '~30–40%' },
    { key: 'medium', label: 'Confiança média', expected: '~65–75%' },
    { key: 'high', label: 'Confiança alta', expected: '~90–100%' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">
            Painel pessoal · salvo no navegador
          </span>
          <h1 className="font-display text-3xl font-bold text-ink">Seu progresso e calibração</h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sheet border border-line-strong text-xs font-medium text-ink hover:bg-panel"
          >
            <Download className="w-3.5 h-3.5" /> Exportar JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sheet border border-line-strong text-xs font-medium text-ink hover:bg-panel"
          >
            <Upload className="w-3.5 h-3.5" /> Importar JSON
          </button>
          <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-danger-soft border border-danger-line text-xs font-medium text-danger"
          >
            <Trash2 className="w-3.5 h-3.5" /> Limpar
          </button>
        </div>
      </div>

      {msg && (
        <div role="status" className="rounded-xl bg-demand-soft border border-demand-line px-4 py-2 text-xs text-demand font-medium">
          {msg}
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="card-sheet p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">Marco Zero (Teoria)</div>
          <div className="font-mono text-2xl font-bold text-demand mt-1 tabular-nums">
            {completedTheory.length} / {readyTheory.length}
          </div>
          <div className="text-[11px] text-muted">{THEORY_CHAPTERS.length} caps. na ementa</div>
        </div>
        <div className="card-sheet p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">Lições concluídas</div>
          <div className="font-mono text-2xl font-bold text-ink mt-1 tabular-nums">
            {completedLessons.length} / {CURRICULUM.length}
          </div>
        </div>
        <div className="card-sheet p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">Taxa de acerto</div>
          <div className="font-mono text-2xl font-bold text-eq mt-1 tabular-nums">
            {totalAttempts ? `${accuracy}%` : '—'}
          </div>
          <div className="text-[11px] text-muted">{totalCorrect} de {totalAttempts} respostas</div>
        </div>
        <div className="card-sheet p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">Confiante e errado</div>
          <div className="font-mono text-2xl font-bold text-danger mt-1 tabular-nums">
            {attempts.filter((a) => a.confidence === 'high' && !a.correct).length}
          </div>
        </div>
        <div className="card-sheet p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">Revisões vencidas</div>
          <div className="font-mono text-2xl font-bold text-supply mt-1 tabular-nums">{dueCards.length}</div>
        </div>
      </div>

      {/* Confidence calibration */}
      <section className="card-sheet p-5 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-ink">Calibração de confiança</h2>
          <p className="text-xs text-muted mt-0.5">
            Compara o quanto você achava que sabia antes da resposta com sua taxa real de acertos.
          </p>
        </div>

        <div className="space-y-3">
          {levels.map((lvl) => {
            const stat = byLevel(lvl.key);
            return (
              <div key={lvl.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">
                    {lvl.label}{' '}
                    <span className="text-muted font-mono text-[10px]">(ideal {lvl.expected})</span>
                  </span>
                  <span className="font-mono text-ink-soft tabular-nums">
                    {stat.pct !== null ? `${stat.pct}% (${stat.ok}/${stat.total})` : 'Sem dados'}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-panel overflow-hidden border border-line">
                  <div
                    className={`h-full transition-all ${
                      lvl.key === 'high'
                        ? 'bg-eq'
                        : lvl.key === 'medium'
                          ? 'bg-demand'
                          : 'bg-warn'
                    }`}
                    style={{ width: `${stat.pct ?? 0}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {overconfident.length > 0 && (
          <div className="rounded-xl bg-danger-soft/55 border border-danger-line p-4 space-y-2">
            <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-danger">
              <AlertCircle className="w-3.5 h-3.5" />
              Onde você estava confiante e errou (vale revisar!)
            </div>
            <ul className="space-y-1.5 text-xs text-ink-soft">
              {overconfident.map((a) => (
                <li key={a.id} className="bg-sheet rounded-lg px-3 py-2 border border-line">
                  <div className="font-medium text-ink">{a.prompt}</div>
                  <div className="font-mono text-[10px] text-muted mt-0.5">
                    {resolveContentSource(a.lessonSlug).title}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Saved Feynman texts */}
      <section className="card-sheet p-5 space-y-3">
        <h2 className="font-display text-xl font-bold text-ink">Suas explicações Feynman</h2>
        {Object.keys(state.feynman).length === 0 ? (
          <p className="text-xs text-muted">
            Nenhuma explicação salva ainda. Ao final de cada lição, escreva o resumo com suas
            palavras para acompanhar sua evolução.
          </p>
        ) : (
          <div className="space-y-3">
            {Object.values(state.feynman).map((entry) => (
              <article key={entry.lessonSlug} className="rounded-xl bg-panel/50 border border-line p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`/licao/${entry.lessonSlug}?etapa=feynman`}
                    className="text-sm font-semibold text-demand hover:underline"
                  >
                    {getLessonMeta(entry.lessonSlug)?.title ?? entry.lessonSlug}
                  </a>
                  <span className="font-mono text-[10px] text-muted">
                    {entry.history.length + 1} versão(ões)
                  </span>
                </div>
                <p className="text-xs text-ink-soft whitespace-pre-wrap leading-relaxed">{entry.text}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

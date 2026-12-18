import { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import type { LessonData } from '@/data/lessonTypes';

interface Props {
  fading: LessonData['fading'];
  onContinue: () => void;
}

export default function FadingPractice({ fading, onContinue }: Props) {
  const [tab, setTab] = useState<'worked' | 'guided' | 'independent'>('worked');
  const [gapValues, setGapValues] = useState<Record<string, string>>({});
  const [gapChecked, setGapChecked] = useState(false);

  const [indPrice, setIndPrice] = useState('');
  const [indQty, setIndQty] = useState('');
  const [indChecked, setIndChecked] = useState(false);

  const normalize = (v: string) => v.trim().replace(',', '.').replace(/\s+/g, '');

  const isGapCorrect = (id: string, answer: string, accepted?: string[]) => {
    const val = normalize(gapValues[id] ?? '');
    if (!val) return false;
    const targets = [answer, ...(accepted ?? [])].map(normalize);
    return targets.includes(val);
  };

  const priceOk = Math.abs(Number(normalize(indPrice)) - fading.independent.expectedPrice) < 0.01;
  const qtyOk = Math.abs(Number(normalize(indQty)) - fading.independent.expectedQty) < 0.01;

  return (
    <div className="card-sheet p-5 sm:p-7 max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-demand">
            Prática guiada com esmaecimento
          </span>
          <h2 className="font-display text-2xl font-bold text-ink mt-0.5">
            Do exemplo resolvido até fazer sozinho
          </h2>
        </div>

        <div className="flex rounded-xl bg-panel p-1 border border-line text-xs font-medium">
          {[
            { key: 'worked', label: '1. Resolvido' },
            { key: 'guided', label: '2. Lacunas' },
            { key: 'independent', label: '3. Sozinho' },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key as any)}
              className={`px-3 py-1 rounded-lg transition-colors ${
                tab === t.key ? 'bg-sheet text-ink font-semibold shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'worked' && (
        <div className="space-y-4">
          <p className="text-sm text-ink-soft bg-panel/60 rounded-xl p-3.5 border border-line">
            {fading.worked.scenario}
          </p>
          <ol className="space-y-2.5">
            {fading.worked.steps.map((s, i) => (
              <li
                key={i}
                className="rounded-xl border border-line bg-sheet p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="text-sm font-semibold text-ink">{s.label}</div>
                  <div className="text-xs text-muted mt-0.5">{s.detail}</div>
                </div>
                {s.result && (
                  <code className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-demand-soft text-demand shrink-0">
                    {s.result}
                  </code>
                )}
              </li>
            ))}
          </ol>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setTab('guided')}
              className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
            >
              Próximo: completar lacunas →
            </button>
          </div>
        </div>
      )}

      {tab === 'guided' && (
        <div className="space-y-4">
          <p className="text-sm text-ink-soft bg-panel/60 rounded-xl p-3.5 border border-line">
            {fading.guided.scenario}
          </p>
          <div className="space-y-3">
            {fading.guided.gaps.map((g, idx) => {
              const ok = gapChecked && isGapCorrect(g.id, g.answer, g.accepted);
              const bad = gapChecked && !ok;
              return (
                <div key={g.id} className="rounded-xl border border-line bg-sheet p-3.5 space-y-1.5">
                  <div className="text-sm text-ink flex flex-wrap items-center gap-1.5 font-mono">
                    <span className="text-xs text-muted mr-1">{idx + 1}.</span>
                    <span>{g.promptBefore}</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      aria-label={`Lacuna ${idx + 1}`}
                      value={gapValues[g.id] ?? ''}
                      onChange={(e) => {
                        setGapValues((prev) => ({ ...prev, [g.id]: e.target.value }));
                        setGapChecked(false);
                      }}
                      className={`w-20 px-2 py-1 rounded-lg border text-center font-mono text-sm font-semibold bg-paper ${
                        ok
                          ? 'border-eq text-eq'
                          : bad
                            ? 'border-danger text-danger'
                            : 'border-line-strong text-ink'
                      }`}
                    />
                    <span>{g.promptAfter}</span>
                    {ok && <CheckCircle2 className="w-4 h-4 text-eq inline" />}
                    {bad && <XCircle className="w-4 h-4 text-danger inline" />}
                  </div>
                  {bad && (
                    <p className="text-xs text-danger flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5" />
                      Dica: {g.hint} (Resposta esperada: {g.answer})
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setGapChecked(true)}
              className="px-4 py-2 rounded-xl bg-demand-soft text-demand text-sm font-semibold btn-tactile"
            >
              Conferir lacunas
            </button>
            <button
              type="button"
              onClick={() => setTab('independent')}
              className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
            >
              Próximo: fazer sozinho →
            </button>
          </div>
        </div>
      )}

      {tab === 'independent' && (
        <div className="space-y-4">
          <p className="text-sm text-ink-soft bg-panel/60 rounded-xl p-3.5 border border-line">
            {fading.independent.scenario}
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-line bg-sheet p-3.5 space-y-1.5">
              <label htmlFor="ind-p" className="text-xs font-medium text-ink block">
                {fading.independent.questionPrice}
              </label>
              <input
                id="ind-p"
                type="text"
                inputMode="decimal"
                placeholder="Ex.: 35"
                value={indPrice}
                onChange={(e) => {
                  setIndPrice(e.target.value);
                  setIndChecked(false);
                }}
                className="w-full px-3 py-2 rounded-lg border border-line-strong bg-paper font-mono text-sm text-ink"
              />
              {indChecked && (
                <div className={`text-xs font-medium ${priceOk ? 'text-eq' : 'text-danger'}`}>
                  {priceOk ? 'Certo!' : `Esperado: ${String(fading.independent.expectedPrice).replace('.', ',')}`}
                </div>
              )}
            </div>
            <div className="rounded-xl border border-line bg-sheet p-3.5 space-y-1.5">
              <label htmlFor="ind-q" className="text-xs font-medium text-ink block">
                {fading.independent.questionQty}
              </label>
              <input
                id="ind-q"
                type="text"
                inputMode="decimal"
                placeholder="Ex.: 30"
                value={indQty}
                onChange={(e) => {
                  setIndQty(e.target.value);
                  setIndChecked(false);
                }}
                className="w-full px-3 py-2 rounded-lg border border-line-strong bg-paper font-mono text-sm text-ink"
              />
              {indChecked && (
                <div className={`text-xs font-medium ${qtyOk ? 'text-eq' : 'text-danger'}`}>
                  {qtyOk ? 'Certo!' : `Esperado: ${String(fading.independent.expectedQty).replace('.', ',')}`}
                </div>
              )}
            </div>
          </div>

          {indChecked && (
            <div className="rounded-xl bg-eq-soft/50 border border-eq-line p-3.5 space-y-1">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-eq">
                Resolução passo a passo
              </div>
              {fading.independent.solutionSteps.map((line, i) => (
                <p key={i} className="font-mono text-xs text-ink-soft">
                  {line}
                </p>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setIndChecked(true)}
              className="px-4 py-2 rounded-xl bg-demand-soft text-demand text-sm font-semibold btn-tactile"
            >
              Verificar resposta
            </button>
            <button
              type="button"
              onClick={onContinue}
              className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
            >
              Ir para o mini quiz →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

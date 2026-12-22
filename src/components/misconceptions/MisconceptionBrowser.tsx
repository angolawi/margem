import { useMemo, useState } from 'react';
import { Scale } from 'lucide-react';
import { DOMAIN_LABELS, type Domain } from '@/data/curriculum';
import { MISCONCEPTIONS } from '@/data/misconceptions';

const FILTER_LABELS: Record<'all' | Domain, string> = {
  all: 'Todos',
  micro: 'Micro',
  macro: 'Macro',
  regulacao: 'Regulação & Setor Público',
};

export default function MisconceptionBrowser() {
  const [domain, setDomain] = useState<'all' | Domain>('all');

  const items = useMemo(
    () => MISCONCEPTIONS.filter((m) => domain === 'all' || m.domain === domain),
    [domain],
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-danger">
            Correção de concepções erradas
          </span>
          <h1 className="font-display text-3xl font-bold text-ink">Biblioteca de equívocos comuns</h1>
          <p className="text-sm text-muted mt-1">
            Confrontar ideias intuitivas porém incorretas é uma das formas mais eficazes de aprender economia.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['all', 'micro', 'macro', 'regulacao'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDomain(d)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-mono uppercase border ${
                domain === d
                  ? 'bg-ink text-sheet border-ink'
                  : 'bg-sheet text-muted border-line-strong hover:text-ink'
              }`}
            >
              {FILTER_LABELS[d]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {items.map((m) => (
          <article key={m.id} id={m.id} className="card-sheet p-5 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-full bg-panel text-muted">
                {DOMAIN_LABELS[m.domain]}
              </span>
              {m.contested && (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full bg-warn-soft border border-warn-line text-warn font-semibold">
                  <Scale className="w-3 h-3" /> {m.contested.note}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <h2 className="text-base font-bold text-danger">Mito: {m.myth}</h2>
              <p className="text-sm font-semibold text-eq">Na prática: {m.reality}</p>
            </div>

            <p className="text-sm text-ink-soft leading-relaxed">{m.explanation}</p>

            {m.contested && (
              <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                <div className="rounded-xl bg-demand-soft/45 border border-demand-line p-3 text-xs text-ink-soft">
                  {m.contested.viewA}
                </div>
                <div className="rounded-xl bg-supply-soft/45 border border-supply-line p-3 text-xs text-ink-soft">
                  {m.contested.viewB}
                </div>
              </div>
            )}

            <p className="text-xs text-muted border-t border-line pt-2">
              <strong>Brasil:</strong> {m.exampleBr}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

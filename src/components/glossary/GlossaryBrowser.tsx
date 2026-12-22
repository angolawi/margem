import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DOMAIN_LABELS, type Domain } from '@/data/curriculum';
import { GLOSSARY } from '@/data/glossary';

const FILTER_LABELS: Record<'all' | Domain, string> = {
  all: 'Todos',
  micro: 'Micro',
  macro: 'Macro',
  regulacao: 'Regulação & Setor Público',
};

export default function GlossaryBrowser() {
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState<'all' | Domain>('all');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter((g) => {
      if (domain !== 'all' && g.domain !== domain) return false;
      if (!q) return true;
      return (
        g.term.toLowerCase().includes(q) ||
        g.eli5.toLowerCase().includes(q) ||
        g.technical.toLowerCase().includes(q)
      );
    });
  }, [query, domain]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">
            Sem economês primeiro
          </span>
          <h1 className="font-display text-3xl font-bold text-ink">Glossário ELI5</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrar termo…"
              className="pl-8 pr-3 py-1.5 rounded-lg bg-sheet border border-line-strong text-xs text-ink"
            />
          </div>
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

      <div className="grid md:grid-cols-2 gap-3.5">
        {items.map((g) => (
          <article
            key={g.term}
            id={encodeURIComponent(g.term)}
            className="card-sheet p-4 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-ink">{g.term}</h2>
              <span className="font-mono text-[9.5px] uppercase px-2 py-0.5 rounded-full bg-panel text-muted shrink-0">
                {DOMAIN_LABELS[g.domain]}
              </span>
            </div>
            <p className="text-sm text-ink-soft leading-relaxed">
              <strong className="text-eq">Em simples:</strong> {g.eli5}
            </p>
            <p className="text-xs text-muted leading-relaxed">
              <strong>Técnico:</strong> {g.technical}
            </p>
            <p className="text-xs text-ink-soft bg-panel/60 rounded-lg px-2.5 py-1.5 border border-line">
              <strong>Brasil:</strong> {g.exampleBr}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  BookOpen,
  Clock,
  CornerDownLeft,
  Library,
  Search,
} from 'lucide-react';
import { CURRICULUM, getLessonMeta } from '@/data/curriculum';
import { GLOSSARY } from '@/data/glossary';
import { MISCONCEPTIONS } from '@/data/misconceptions';
import { THEORY_CHAPTERS } from '@/data/theoryCatalog';
import { getTheoryChapterData } from '@/data/theory';
import { loadState } from '@/lib/storage';

interface Props {
  open: boolean;
  onClose: () => void;
}

interface SearchHit {
  id: string;
  kind: 'theory' | 'lesson' | 'glossary' | 'misconception';
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
}

export default function SearchModal({ open, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [recent, setRecent] = useState<Array<{ slug: string; step: number }>>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setRecent(loadState().recentLessons.slice(0, 3));
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const allHits = useMemo<SearchHit[]>(() => {
    const items: SearchHit[] = [];
    for (const ch of THEORY_CHAPTERS) {
      if (ch.status === 'ready') {
        items.push({
          id: `t-${ch.slug}`,
          kind: 'theory',
          title: `Cap. ${String(ch.chapterNumber).padStart(2, '0')} — ${ch.title}`,
          subtitle: ch.subtitle,
          href: `/teoria/${ch.slug}`,
          badge: `00 · Marco Zero`,
        });
        const data = getTheoryChapterData(ch.slug);
        if (data) {
          for (const sec of data.sections) {
            items.push({
              id: `ts-${ch.slug}-${sec.id}`,
              kind: 'theory',
              title: `${sec.code} ${sec.title}`,
              subtitle: ch.title,
              href: `/teoria/${ch.slug}#${sec.id}`,
              badge: `Cap. ${String(ch.chapterNumber).padStart(2, '0')}`,
            });
          }
        }
      }
    }
    for (const l of CURRICULUM) {
      if (l.status === 'ready') {
        items.push({
          id: `l-${l.slug}`,
          kind: 'lesson',
          title: l.title,
          subtitle: l.subtitle,
          href: `/licao/${l.slug}`,
          badge: `${l.moduleCode} · ${l.stepsCount} passos`,
        });
      }
    }
    for (const g of GLOSSARY) {
      items.push({
        id: `g-${g.term}`,
        kind: 'glossary',
        title: g.term,
        subtitle: g.eli5,
        href: `/glossario#${encodeURIComponent(g.term)}`,
        badge: 'Glossário',
      });
    }
    for (const m of MISCONCEPTIONS) {
      items.push({
        id: `m-${m.id}`,
        kind: 'misconception',
        title: m.myth,
        subtitle: m.reality,
        href: `/equivocos#${m.id}`,
        badge: 'Equívoco',
      });
    }
    return items;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allHits.slice(0, 8);
    return allHits
      .filter(
        (h) =>
          h.title.toLowerCase().includes(q) ||
          h.subtitle.toLowerCase().includes(q) ||
          (h.badge ?? '').toLowerCase().includes(q),
      )
      .slice(0, 12);
  }, [query, allHits]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      window.location.href = filtered[activeIdx]!.href;
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Busca rápida"
      onKeyDown={onKeyDown}
    >
      <div className="fixed inset-0 bg-black/45 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl rounded-2xl bg-sheet border-2 border-ink shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-line">
          <Search className="w-4 h-4 text-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar lições, conceitos do glossário, equívocos…"
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="px-1.5 py-0.5 rounded bg-panel border border-line font-mono text-[10px] text-muted hover:text-ink"
          >
            esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
          {!query && recent.length > 0 && (
            <div>
              <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted flex items-center gap-1">
                <Clock className="w-3 h-3" /> Recentes
              </div>
              {recent.map((r) => {
                const meta = getLessonMeta(r.slug);
                if (!meta) return null;
                return (
                  <a
                    key={r.slug}
                    href={`/licao/${r.slug}/${r.step}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-eq-soft transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-ink truncate">{meta.title}</div>
                      <div className="text-xs text-muted">Continuar no passo {r.step}</div>
                    </div>
                    <CornerDownLeft className="w-3.5 h-3.5 text-muted shrink-0" />
                  </a>
                );
              })}
            </div>
          )}

          <div>
            <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
              {query ? `Resultados (${filtered.length})` : 'Explorar'}
            </div>
            {filtered.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-muted">
                Nenhum resultado para “{query}”.
              </p>
            ) : (
              <ul className="space-y-0.5">
                {filtered.map((hit, idx) => {
                  const Icon =
                    hit.kind === 'theory'
                      ? BookMarked
                      : hit.kind === 'lesson'
                        ? BookOpen
                        : hit.kind === 'glossary'
                          ? Library
                          : AlertTriangle;
                  const active = idx === activeIdx;
                  return (
                    <li key={hit.id}>
                      <a
                        href={hit.href}
                        onClick={onClose}
                        onMouseEnter={() => setActiveIdx(idx)}
                        className={`flex items-start justify-between gap-3 px-3 py-2 rounded-xl transition-colors ${
                          active ? 'bg-eq-soft border border-eq-line' : 'border border-transparent hover:bg-panel'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 mt-0.5 text-muted shrink-0" />
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-ink truncate">{hit.title}</div>
                            <div className="text-xs text-muted line-clamp-1">{hit.subtitle}</div>
                          </div>
                        </div>
                        {hit.badge && (
                          <span className="font-mono text-[10px] text-muted bg-panel px-1.5 py-0.5 rounded shrink-0">
                            {hit.badge}
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className="px-4 py-2 border-t border-line bg-panel/60 flex items-center justify-between font-mono text-[10px] text-muted">
          <span>↑↓ navegar · Enter abrir</span>
          <span>
            {THEORY_CHAPTERS.filter((c) => c.status === 'ready').length} caps. teóricos ·{' '}
            {CURRICULUM.length} lições · {GLOSSARY.length} conceitos
          </span>
        </div>
      </div>
    </div>
  );
}

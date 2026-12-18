import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, FileText, Folder, X } from 'lucide-react';
import { CURRICULUM, MODULES } from '@/data/curriculum';
import { loadState, type UserState } from '@/lib/storage';

interface Props {
  currentSlug?: string;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const MOBILE_LINKS = [
  { label: 'Trilha', href: '/' },
  { label: 'Revisão', href: '/revisao' },
  { label: 'Progresso', href: '/progresso' },
  { label: 'Glossário', href: '/glossario' },
  { label: 'Equívocos', href: '/equivocos' },
];

export default function ChapterTree({ currentSlug, mobileOpen = false, onCloseMobile }: Props) {
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({
    '01': true,
    '02': true,
  });
  const [state, setState] = useState<UserState | null>(null);

  useEffect(() => {
    const sync = () => setState(loadState());
    sync();
    window.addEventListener('margem:state-changed', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('margem:state-changed', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const totalCompleted = CURRICULUM.filter((l) => state?.lessons[l.slug]?.completed).length;

  const toggleModule = (code: string) => {
    setOpenModules((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const treeContent = (isDrawer: boolean) => (
    <div className="flex flex-col h-full">
      {isDrawer && (
        <div className="p-3 border-b border-line">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Navegação
            </span>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Fechar menu"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-line-strong bg-sheet text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {MOBILE_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={onCloseMobile}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-sheet border border-line text-ink-soft hover:bg-panel"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="px-3 pt-3 pb-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-ink flex items-center gap-1.5">
          <Folder className="w-3.5 h-3.5 text-supply" />
          Currículo
        </span>
        <span className="font-mono text-[11px] text-muted tabular-nums">
          {CURRICULUM.length} lições
        </span>
      </div>

      <nav aria-label="Árvore de capítulos" className="flex-1 overflow-y-auto px-2 pb-3 space-y-2">
        {MODULES.map((mod) => {
          const isOpen = openModules[mod.code];
          const modDone = mod.lessons.filter((l) => state?.lessons[l.slug]?.completed).length;
          return (
            <div key={mod.code}>
              <button
                type="button"
                onClick={() => toggleModule(mod.code)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between px-1.5 py-1.5 rounded-lg text-xs font-semibold text-ink hover:bg-panel transition-colors"
              >
                <span className="flex items-center gap-1.5 truncate">
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-muted shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-muted shrink-0" />
                  )}
                  <span className="font-mono text-muted">{mod.code}.</span>
                  <span className="truncate">{mod.title}</span>
                </span>
                <span className="font-mono text-[11px] text-muted tabular-nums ml-1">
                  {modDone}/{mod.lessons.length}
                </span>
              </button>

              {isOpen && (
                <ul className="mt-0.5 ml-3 pl-2 border-l border-line space-y-0.5">
                  {mod.lessons.map((lesson) => {
                    const active = lesson.slug === currentSlug;
                    const done = state?.lessons[lesson.slug]?.completed;
                    const ready = lesson.status === 'ready';

                    if (!ready) {
                      return (
                        <li
                          key={lesson.slug}
                          className="flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-lg text-[12px] text-muted/80"
                        >
                          <span className="flex items-center gap-1.5 min-w-0">
                            <FileText className="w-3 h-3 shrink-0 opacity-50" />
                            <span className="truncate">{lesson.title}</span>
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-wide px-1 py-0.5 rounded bg-panel text-muted shrink-0">
                            em breve
                          </span>
                        </li>
                      );
                    }

                    return (
                      <li key={lesson.slug}>
                        <a
                          href={`/licao/${lesson.slug}`}
                          onClick={onCloseMobile}
                          aria-current={active ? 'page' : undefined}
                          className={`flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-lg text-[12px] transition-colors ${
                            active
                              ? 'bg-eq-soft text-eq font-semibold border border-eq-line'
                              : 'text-ink-soft hover:bg-panel hover:text-ink border border-transparent'
                          }`}
                        >
                          <span className="flex items-center gap-1.5 min-w-0">
                            {done ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-eq shrink-0" />
                            ) : (
                              <FileText className="w-3.5 h-3.5 shrink-0 opacity-75" />
                            )}
                            <span className="truncate">{lesson.title}</span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="p-2.5 border-t border-line">
        <a
          href="/progresso"
          onClick={onCloseMobile}
          className="flex items-center justify-between px-3 py-2 rounded-xl bg-sheet border border-line hover:bg-panel transition-colors"
        >
          <span className="font-mono text-[11px] font-semibold tracking-wider text-muted">
            PROGRESSO
          </span>
          <span className="font-mono text-xs font-semibold text-ink tabular-nums flex items-center gap-1">
            {totalCompleted} / {CURRICULUM.length}
            <ChevronRight className="w-3.5 h-3.5 text-muted" />
          </span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent left rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-line bg-paper h-[calc(100dvh-3.25rem)] sticky top-13">
        {treeContent(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de capítulos"
        >
          <div className="fixed inset-0 bg-black/45 backdrop-blur-[1px]" onClick={onCloseMobile} />
          <aside className="relative z-10 w-[82vw] max-w-xs h-full bg-paper border-r border-line shadow-2xl">
            {treeContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}

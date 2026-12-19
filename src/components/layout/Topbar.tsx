import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookMarked,
  BookOpen,
  Compass,
  Library,
  Menu,
  Moon,
  RotateCw,
  Search,
  Sun,
} from 'lucide-react';
import SearchModal from './SearchModal';
import { loadState } from '@/lib/storage';
import { isDue } from '@/lib/sm2';

export type NavKey =
  | 'inicio'
  | 'teoria'
  | 'licao'
  | 'revisao'
  | 'progresso'
  | 'glossario'
  | 'equivocos';

interface Props {
  activeNav: NavKey;
  showMenuButton?: boolean;
}

const NAV_ITEMS: Array<{ key: NavKey; label: string; href: string; icon: typeof Compass }> = [
  { key: 'inicio', label: 'Trilha', href: '/', icon: Compass },
  { key: 'teoria', label: 'Marco Zero', href: '/teoria', icon: BookMarked },
  { key: 'licao', label: 'Lições', href: '/licao/escassez-custo-oportunidade', icon: BookOpen },
  { key: 'revisao', label: 'Revisão', href: '/revisao', icon: RotateCw },
  { key: 'progresso', label: 'Progresso', href: '/progresso', icon: BarChart3 },
  { key: 'glossario', label: 'Glossário', href: '/glossario', icon: Library },
  { key: 'equivocos', label: 'Equívocos', href: '/equivocos', icon: AlertTriangle },
];

export default function Topbar({ activeNav, showMenuButton = false }: Props) {
  const [dark, setDark] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dueCount, setDueCount] = useState(0);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    const syncDue = () => {
      const state = loadState();
      const count = Object.values(state.cards).filter((c) => isDue(c)).length;
      setDueCount(count);
    };
    syncDue();
    window.addEventListener('margem:state-changed', syncDue);
    window.addEventListener('storage', syncDue);
    return () => {
      window.removeEventListener('margem:state-changed', syncDue);
      window.removeEventListener('storage', syncDue);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('margem:theme', next ? 'dark' : 'light');
    } catch {}
  };

  const openDrawer = () => {
    window.dispatchEvent(new CustomEvent('margem:toggle-drawer'));
  };

  return (
    <>
      <header className="sticky top-0 z-30 h-13 w-full bg-paper/95 backdrop-blur border-b border-line">
        <div className="h-full px-3 sm:px-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {showMenuButton && (
              <button
                type="button"
                onClick={openDrawer}
                aria-label="Abrir menu de capítulos"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-line-strong bg-sheet text-ink hover:bg-panel"
              >
                <Menu className="w-4 h-4" />
              </button>
            )}

            <a
              href="/"
              className="inline-flex items-center gap-2 font-display font-bold text-xl tracking-tight text-ink shrink-0"
            >
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect
                  x="1"
                  y="1"
                  width="30"
                  height="30"
                  rx="7"
                  className="fill-sheet stroke-ink"
                  strokeWidth="2"
                />
                <path d="M7 9L25 23" className="stroke-demand" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M7 23L25 9" className="stroke-supply" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="16" cy="16" r="3.2" className="fill-eq stroke-ink" strokeWidth="1.5" />
              </svg>
              <span>Margem</span>
            </a>

            <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1 ml-4">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = item.key === activeNav;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      active
                        ? 'bg-eq-soft text-eq border border-eq-line font-semibold'
                        : 'text-ink-soft hover:bg-panel hover:text-ink border border-transparent'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {item.key === 'revisao' && dueCount > 0 && (
                      <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-supply text-white text-[10px] font-mono tabular-nums leading-tight">
                        {dueCount}
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Buscar lições e conceitos"
              className="inline-flex items-center gap-2 h-9 px-2.5 sm:px-3 rounded-lg border border-line-strong bg-sheet text-muted hover:text-ink hover:bg-panel text-xs transition-colors"
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Buscar lições, conceitos…</span>
              <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded bg-panel border border-line font-mono text-[10px] text-muted">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
              title={dark ? 'Modo claro' : 'Modo escuro'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-line-strong bg-sheet text-ink hover:bg-panel transition-colors"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

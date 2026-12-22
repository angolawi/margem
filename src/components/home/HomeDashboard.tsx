import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  FlaskConical,
  Lock,
  Play,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import {
  CURRICULUM,
  EDITAL_REGULACAO_LESSON_SLUGS,
  MODULES,
  getLessonMeta,
} from '@/data/curriculum';
import { EDITAL_REGULACAO_THEORY_SLUGS, THEORY_CHAPTERS } from '@/data/theoryCatalog';
import { loadState, type UserState } from '@/lib/storage';
import { isDue } from '@/lib/sm2';

export default function HomeDashboard() {
  const [state, setState] = useState<UserState | null>(null);
  const [showAllTheory, setShowAllTheory] = useState(false);
  const [editalFilter, setEditalFilter] = useState<'all' | 'edital-regulacao'>('all');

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

  const dueCount = state ? Object.values(state.cards).filter((c) => isDue(c)).length : 0;
  const completedCount = state
    ? CURRICULUM.filter((l) => state.lessons[l.slug]?.completed).length
    : 0;
  const readyTheory = THEORY_CHAPTERS.filter((c) => c.status === 'ready');
  const upcomingTheory = THEORY_CHAPTERS.filter((c) => c.status !== 'ready');
  const theoryDone = state
    ? readyTheory.filter((c) => state.theory[c.slug]?.completed).length
    : 0;

  const recent = state?.recentLessons[0];
  const recentMeta = recent ? getLessonMeta(recent.slug) : undefined;
  const recentProgress = recent ? state?.lessons[recent.slug] : undefined;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="card-sheet p-6 sm:p-8 stage-grid relative overflow-hidden">
        <div className="max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-eq-soft border border-eq-line text-eq font-mono text-[10.5px] font-semibold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            Economia interativa · PT-BR
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-[1.1]">
            Entenda a lógica da economia — da teoria rigorosa à simulação.
          </h1>
          <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
            Comece pelos capítulos teóricos do <strong>00. Marco Zero</strong> (fundamentados em
            Vasconcellos, com deduções, gráficos analíticos e questões comentadas) e avance para os
            laboratórios interativos com exemplos brasileiros (café, IPCA, Selic, Copom, Pix),
            Técnica Feynman e repetição espaçada.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {recentMeta && recentProgress ? (
              <>
                <a
                  href={
                    recentProgress.lastStage === 'diagrama'
                      ? `/licao/${recentMeta.slug}/${recentProgress.lastStep}`
                      : `/licao/${recentMeta.slug}?etapa=${recentProgress.lastStage}`
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
                >
                  <Play className="w-4 h-4" />
                  Continuar: {recentMeta.title}
                  <span className="font-mono text-[11px] opacity-80">
                    (passo {recentProgress.lastStep})
                  </span>
                </a>
                <a
                  href="/teoria/introducao-a-economia"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-demand-soft text-demand text-sm font-semibold border border-demand-line hover:opacity-90 transition-opacity"
                >
                  <BookMarked className="w-4 h-4" />
                  Marco Zero (Teoria)
                </a>
              </>
            ) : (
              <>
                <a
                  href="/teoria/introducao-a-economia"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
                >
                  <BookMarked className="w-4 h-4" />
                  Começar pelo Marco Zero (Teoria)
                </a>
                <a
                  href="/licao/escassez-custo-oportunidade"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sheet text-ink text-sm font-medium border border-line-strong hover:bg-panel transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  Ir ao laboratório interativo
                </a>
              </>
            )}

            <a
              href="/revisao"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sheet text-ink text-sm font-medium border border-line-strong hover:bg-panel transition-colors"
            >
              <RotateCw className="w-4 h-4" />
              Revisão diária
              {dueCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-supply text-white font-mono text-[10px] tabular-nums">
                  {dueCount}
                </span>
              )}
            </a>
          </div>
        </div>
      </section>

      {/* Quick stats row */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="card-sheet p-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
            Marco Zero (Teoria)
          </div>
          <div className="font-mono text-2xl font-bold text-demand mt-1 tabular-nums">
            {theoryDone}{' '}
            <span className="text-sm font-normal text-muted">/ {readyTheory.length} lidos</span>
          </div>
        </div>
        <div className="card-sheet p-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
            Lições interativas
          </div>
          <div className="font-mono text-2xl font-bold text-ink mt-1 tabular-nums">
            {completedCount}{' '}
            <span className="text-sm font-normal text-muted">/ {CURRICULUM.length}</span>
          </div>
        </div>
        <div className="card-sheet p-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
            Para revisar hoje
          </div>
          <div
            className={`font-mono text-2xl font-bold mt-1 tabular-nums ${
              dueCount > 0 ? 'text-supply' : 'text-eq'
            }`}
          >
            {dueCount}
          </div>
        </div>
        <div className="card-sheet p-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
            Privacidade
          </div>
          <div className="text-sm font-semibold text-ink mt-1.5">100% local · sem login</div>
        </div>
      </section>

      {/* Mobile shortcut pills */}
      <nav aria-label="Atalhos" className="grid grid-cols-2 sm:hidden gap-2">
        <a href="/teoria" className="card-sheet px-3 py-2.5 text-xs font-semibold text-demand">
          00. Marco Zero (Teoria) →
        </a>
        <a href="/progresso" className="card-sheet px-3 py-2.5 text-xs font-semibold text-ink">
          Progresso e calibração →
        </a>
        <a href="/glossario" className="card-sheet px-3 py-2.5 text-xs font-semibold text-ink">
          Glossário ELI5 →
        </a>
        <a href="/equivocos" className="card-sheet px-3 py-2.5 text-xs font-semibold text-ink">
          Equívocos comuns →
        </a>
      </nav>

      {/* Curriculum modules: 00 Marco Zero BEFORE 01 Micro, 02 Macro & 03 Setor Público/Regulação */}
      <section className="space-y-8">
        <div className="card-sheet p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-eq font-semibold">
              Filtro de Trilha de Estudo
            </div>
            <p className="text-xs text-muted mt-0.5">
              Alterne entre o catálogo completo do Margem e o recorte cirúrgico para o programa de{' '}
              <strong className="text-ink">Microeconomia, Setor Público e Regulação</strong>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setEditalFilter('all')}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs border transition-colors ${
                editalFilter === 'all'
                  ? 'bg-ink text-sheet border-ink font-semibold'
                  : 'bg-sheet text-ink-soft border-line-strong hover:bg-panel'
              }`}
            >
              Catálogo Completo ({THEORY_CHAPTERS.length}T + {CURRICULUM.length}L)
            </button>
            <button
              type="button"
              onClick={() => setEditalFilter('edital-regulacao')}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs border transition-colors ${
                editalFilter === 'edital-regulacao'
                  ? 'bg-eq text-white border-eq font-semibold'
                  : 'bg-sheet text-eq border-eq-line hover:bg-eq-soft'
              }`}
            >
              Trilha Edital: Economia &amp; Regulação (8T + 8L)
            </button>
          </div>
        </div>
        {/* 00. MARCO ZERO — CAPÍTULOS TEÓRICOS */}
        <div className="space-y-3.5">
          <div className="flex items-end justify-between gap-2 border-b border-demand-line pb-2.5 flex-wrap">
            <div>
              <span className="font-mono text-xs font-bold text-demand">00.</span>
              <h2 className="font-display text-2xl font-bold text-ink inline ml-1.5">
                Marco Zero — Capítulos Teóricos
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-0.5">
                Fundamentação teórica aprofundada (base Vasconcellos: definições, deduções, gráficos
                analíticos e questões comentadas) antes dos tópicos interativos.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs text-muted tabular-nums">
                {theoryDone}/{readyTheory.length} lidos · {THEORY_CHAPTERS.length} na ementa
              </span>
              <a
                href="/teoria"
                className="font-mono text-xs font-semibold text-demand hover:underline"
              >
                Ver sumário completo →
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {readyTheory
              .filter(
                (ch) =>
                  editalFilter === 'all' || EDITAL_REGULACAO_THEORY_SLUGS.has(ch.slug),
              )
              .map((ch) => {
              const done = state?.theory[ch.slug]?.completed;
              const linkedLesson = ch.relatedLessonSlugs[0]
                ? getLessonMeta(ch.relatedLessonSlugs[0])
                : undefined;

              return (
                <a
                  key={ch.slug}
                  href={`/teoria/${ch.slug}`}
                  className="card-sheet p-4 flex flex-col justify-between gap-3 border-demand-line/80 hover:border-ink transition-colors group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold text-demand">
                        CAP. {String(ch.chapterNumber).padStart(2, '0')} · PARTE {ch.part}
                      </span>
                      {done ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-eq-soft text-eq font-mono text-[9.5px] font-semibold">
                          <CheckCircle2 className="w-3 h-3" /> Estudado
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-demand-soft text-demand font-mono text-[9.5px] font-semibold">
                          Base Teórica
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-ink leading-snug group-hover:text-demand transition-colors">
                      {ch.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">{ch.subtitle}</p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-line">
                    {linkedLesson && (
                      <div className="font-mono text-[10px] text-eq flex items-center gap-1">
                        <FlaskConical className="w-3 h-3 shrink-0" />
                        <span className="truncate">
                          Prepara p/ Lição #{String(linkedLesson.order).padStart(2, '0')}:{' '}
                          {linkedLesson.title}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> ~{ch.readingMin} min · questões comentadas
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-ink group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Collapsible preview of structured upcoming chapters */}
          {editalFilter === 'all' && upcomingTheory.length > 0 && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowAllTheory((v) => !v)}
                aria-expanded={showAllTheory}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sheet border border-line-strong text-xs font-mono text-ink-soft hover:bg-panel transition-colors"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${showAllTheory ? 'rotate-180' : ''}`}
                />
                {showAllTheory
                  ? 'Ocultar próximos capítulos teóricos estruturados'
                  : `Ver os próximos ${upcomingTheory.length} capítulos teóricos estruturados (Micro e Macro)`}
              </button>

              {showAllTheory && (
                <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {upcomingTheory.map((ch) => (
                    <div
                      key={ch.slug}
                      className="rounded-2xl border border-line bg-panel/45 p-4 flex flex-col justify-between gap-2 opacity-80"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-muted">
                            CAP. {String(ch.chapterNumber).padStart(2, '0')} · PARTE {ch.part}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-panel border border-line font-mono text-[9.5px] uppercase text-muted">
                            <Lock className="w-2.5 h-2.5" /> Em breve
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-ink-soft leading-snug">
                          {ch.title}
                        </h3>
                        <p className="text-xs text-muted line-clamp-2">{ch.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* 01, 02 & 03 INTERACTIVE MODULES */}
        {MODULES.map((mod) => {
          const visibleLessons =
            editalFilter === 'all'
              ? mod.lessons
              : mod.lessons.filter((l) => EDITAL_REGULACAO_LESSON_SLUGS.has(l.slug));
          if (visibleLessons.length === 0) return null;
          const modDone = visibleLessons.filter((l) => state?.lessons[l.slug]?.completed).length;
          return (
            <div key={mod.code} className="space-y-3">
              <div className="flex items-end justify-between gap-2 border-b border-line pb-2">
                <div>
                  <span className="font-mono text-xs text-muted">{mod.code}.</span>
                  <h2 className="font-display text-2xl font-bold text-ink inline ml-1.5">
                    {mod.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted mt-0.5">{mod.description}</p>
                </div>
                <span className="font-mono text-xs text-muted tabular-nums shrink-0">
                  {modDone}/{visibleLessons.length} concluídas
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {visibleLessons.map((lesson) => {
                  const ready = lesson.status === 'ready';
                  const prog = state?.lessons[lesson.slug];
                  if (!ready) {
                    return (
                      <div
                        key={lesson.slug}
                        className="rounded-2xl border border-line bg-panel/45 p-4 flex flex-col justify-between gap-2 opacity-75"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] text-muted">
                              #{String(lesson.order).padStart(2, '0')}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-panel border border-line font-mono text-[9.5px] uppercase text-muted">
                              <Lock className="w-2.5 h-2.5" /> Em breve
                            </span>
                          </div>
                          <h3 className="text-sm font-semibold text-ink-soft leading-snug">
                            {lesson.title}
                          </h3>
                          <p className="text-xs text-muted line-clamp-2">{lesson.subtitle}</p>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={lesson.slug}
                      href={`/licao/${lesson.slug}`}
                      className="card-sheet p-4 flex flex-col justify-between gap-3 hover:border-ink transition-colors group"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold text-demand">
                            #{String(lesson.order).padStart(2, '0')} · {lesson.level}
                          </span>
                          {prog?.completed ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-eq-soft text-eq font-mono text-[9.5px] font-semibold">
                              <CheckCircle2 className="w-3 h-3" /> Concluída
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-eq-soft text-eq font-mono text-[9.5px] font-semibold">
                              Disponível
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-lg font-bold text-ink leading-snug group-hover:text-demand transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-xs text-muted leading-relaxed">{lesson.subtitle}</p>
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-mono text-muted pt-2 border-t border-line">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {lesson.durationMin} min · {lesson.stepsCount} passos
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-ink group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

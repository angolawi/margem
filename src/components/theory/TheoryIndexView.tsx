import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Clock,
  FlaskConical,
  Lock,
  Sparkles,
} from 'lucide-react';
import { getLessonMeta } from '@/data/curriculum';
import { THEORY_CHAPTERS, THEORY_PARTS } from '@/data/theoryCatalog';
import type { TheoryPart } from '@/data/theoryTypes';
import { loadState, type UserState } from '@/lib/storage';

export default function TheoryIndexView() {
  const [state, setState] = useState<UserState | null>(null);
  const [partFilter, setPartFilter] = useState<'all' | TheoryPart>('all');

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

  const readyChapters = THEORY_CHAPTERS.filter((c) => c.status === 'ready');
  const completedCount = state
    ? THEORY_CHAPTERS.filter((c) => state.theory[c.slug]?.completed).length
    : 0;

  const visibleParts =
    partFilter === 'all' ? THEORY_PARTS : THEORY_PARTS.filter((p) => p.part === partFilter);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="card-sheet p-6 sm:p-8 stage-grid space-y-4">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-demand-soft border border-demand-line text-demand font-mono text-[10.5px] font-semibold uppercase tracking-wider">
            <BookMarked className="w-3 h-3" />
            00. Marco Zero · Fundamentação Teórica
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-[1.1]">
            A base teórica completa antes dos laboratórios interativos.
          </h1>
          <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
            Capítulos expositivos estruturados segundo a tradição de{' '}
            <em>Economia: Micro e Macro</em> (Vasconcellos): definições formais, cláusula{' '}
            <em>coeteris paribus</em>, deduções algébricas, gráficos analíticos em SVG, quadros
            comparativos e questões clássicas comentadas alternativa por alternativa com agendamento
            automático na repetição espaçada (SM-2).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <a
            href="/teoria/introducao-a-economia"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
          >
            <Sparkles className="w-4 h-4" />
            Ler Capítulo 01: Introdução à Economia
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sheet text-ink text-sm font-medium border border-line-strong hover:bg-panel transition-colors"
          >
            Voltar à trilha completa →
          </a>
        </div>
      </section>

      {/* Stats + Part Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { key: 'all', label: `Todas as Partes (${THEORY_CHAPTERS.length})` },
            { key: 'I', label: 'Parte I · Introdução (1)' },
            { key: 'II', label: 'Parte II · Micro (6)' },
            { key: 'III', label: 'Parte III · Macro (9)' },
          ].map((tab) => {
            const active = partFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setPartFilter(tab.key as 'all' | TheoryPart)}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs border transition-colors ${
                  active
                    ? 'bg-ink text-sheet border-ink font-semibold'
                    : 'bg-sheet text-ink-soft border-line-strong hover:bg-panel'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="font-mono text-xs text-muted tabular-nums">
          Lidos: <strong className="text-eq">{completedCount}</strong> / {readyChapters.length}{' '}
          disponíveis ({THEORY_CHAPTERS.length} planejados)
        </div>
      </div>

      {/* Parts & Chapters */}
      <div className="space-y-8">
        {visibleParts.map((partGroup) => (
          <section key={partGroup.part} className="space-y-3.5">
            <div className="border-b border-line pb-2">
              <span className="font-mono text-xs text-demand font-semibold">
                PARTE {partGroup.part}
              </span>
              <h2 className="font-display text-2xl font-bold text-ink mt-0.5">
                {partGroup.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted">{partGroup.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {partGroup.chapters.map((ch) => {
                const ready = ch.status === 'ready';
                const done = state?.theory[ch.slug]?.completed;
                const primaryLesson = ch.relatedLessonSlugs[0]
                  ? getLessonMeta(ch.relatedLessonSlugs[0])
                  : undefined;

                if (!ready) {
                  return (
                    <article
                      key={ch.slug}
                      className="rounded-2xl border border-line bg-panel/45 p-5 flex flex-col justify-between gap-3 opacity-85"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10.5px] text-muted font-semibold">
                            CAPÍTULO {String(ch.chapterNumber).padStart(2, '0')} · PARTE {ch.part}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-panel border border-line font-mono text-[9.5px] uppercase text-muted">
                            <Lock className="w-2.5 h-2.5" /> Estruturado · Em breve
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-ink-soft leading-snug">
                          {ch.title}
                        </h3>
                        <p className="text-xs text-muted leading-relaxed">{ch.subtitle}</p>
                        <ul className="pt-1 space-y-1 text-[11.5px] text-muted list-disc pl-4">
                          {ch.syllabusTopics.map((topic, i) => (
                            <li key={i}>{topic}</li>
                          ))}
                        </ul>
                      </div>

                      {primaryLesson && (
                        <div className="pt-2 border-t border-line/70 font-mono text-[10.5px] text-muted flex items-center justify-between">
                          <span>Conecta-se à Lição #{String(primaryLesson.order).padStart(2, '0')}</span>
                          <span>~{ch.readingMin} min</span>
                        </div>
                      )}
                    </article>
                  );
                }

                return (
                  <article
                    key={ch.slug}
                    className="card-sheet p-5 flex flex-col justify-between gap-4 hover:border-ink transition-colors"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-mono text-[10.5px] font-semibold text-demand">
                          CAPÍTULO {String(ch.chapterNumber).padStart(2, '0')} · PARTE {ch.part}
                        </span>
                        {done ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-eq-soft text-eq border border-eq-line font-mono text-[10px] font-semibold">
                            <CheckCircle2 className="w-3 h-3" /> Capítulo estudado
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-demand-soft text-demand border border-demand-line font-mono text-[10px] font-semibold">
                            Disponível agora
                          </span>
                        )}
                      </div>

                      <a href={`/teoria/${ch.slug}`} className="block group">
                        <h3 className="font-display text-xl font-bold text-ink leading-snug group-hover:text-demand transition-colors">
                          {ch.title}
                        </h3>
                      </a>
                      <p className="text-xs sm:text-[13px] text-ink-soft leading-relaxed">
                        {ch.subtitle}
                      </p>

                      <ul className="pt-1 space-y-1 text-xs text-muted list-disc pl-4">
                        {ch.syllabusTopics.map((topic, i) => (
                          <li key={i}>{topic}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-line flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {ch.readingMin} min
                        </span>
                        {primaryLesson && primaryLesson.status === 'ready' && (
                          <a
                            href={`/licao/${primaryLesson.slug}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-panel hover:bg-eq-soft hover:text-eq transition-colors"
                          >
                            <FlaskConical className="w-3 h-3" />
                            Lab #{String(primaryLesson.order).padStart(2, '0')}
                          </a>
                        )}
                      </div>

                      <a
                        href={`/teoria/${ch.slug}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-eq-soft text-eq text-xs font-semibold btn-tactile"
                      >
                        Estudar capítulo <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

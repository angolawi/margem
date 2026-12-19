import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Clock,
  FlaskConical,
  Lightbulb,
  ListTree,
  Sigma,
} from 'lucide-react';
import { getLessonMeta } from '@/data/curriculum';
import { THEORY_CHAPTERS } from '@/data/theoryCatalog';
import type {
  TheoryBlock,
  TheoryCalloutTone,
  TheoryChapterData,
  TheoryChapterMeta,
} from '@/data/theoryTypes';
import { loadState, updateState } from '@/lib/storage';
import { createSm2Card } from '@/lib/sm2';
import ChapterTree from '@/components/layout/ChapterTree';
import TheoryDiagrams from './TheoryDiagrams';
import CommentedQuestions from './CommentedQuestions';

interface Props {
  meta: TheoryChapterMeta;
  chapter: TheoryChapterData;
}

const CALLOUT_STYLES: Record<
  TheoryCalloutTone,
  { badge: string; boxCls: string; badgeCls: string; Icon: typeof BookOpen }
> = {
  definition: {
    badge: 'Definição Formal',
    boxCls: 'bg-demand-soft/45 border-demand-line',
    badgeCls: 'bg-demand-soft text-demand border-demand-line',
    Icon: BookOpen,
  },
  axiom: {
    badge: 'Princípio & Demonstração',
    boxCls: 'bg-eq-soft/45 border-eq-line',
    badgeCls: 'bg-eq-soft text-eq border-eq-line',
    Icon: Lightbulb,
  },
  'exam-trap': {
    badge: 'Armadilha Clássica de Prova',
    boxCls: 'bg-danger-soft/45 border-danger-line',
    badgeCls: 'bg-danger-soft text-danger border-danger-line',
    Icon: AlertTriangle,
  },
  example: {
    badge: 'Aplicação Analítica',
    boxCls: 'bg-warn-soft/45 border-warn-line',
    badgeCls: 'bg-warn-soft text-warn border-warn-line',
    Icon: Sigma,
  },
};

export default function TheoryReader({ meta, chapter }: Props) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const onToggle = () => setDrawerOpen((o) => !o);
    window.addEventListener('margem:toggle-drawer', onToggle);
    return () => window.removeEventListener('margem:toggle-drawer', onToggle);
  }, []);

  useEffect(() => {
    const sync = () => {
      const st = loadState();
      setCompleted(Boolean(st.theory[meta.slug]?.completed));
    };
    sync();
    window.addEventListener('margem:state-changed', sync);
    return () => window.removeEventListener('margem:state-changed', sync);
  }, [meta.slug]);

  const toggleCompleted = () => {
    const next = !completed;
    setCompleted(next);
    updateState((prev) => {
      const cards = { ...prev.cards };
      if (next) {
        // Seed first 2 commented questions into SM-2 if user hasn't practiced them yet
        for (const q of chapter.questions.slice(0, 2)) {
          if (!cards[q.id]) {
            cards[q.id] = createSm2Card(
              { id: q.id, lessonSlug: meta.slug, domain: meta.domain, kind: 'quiz' },
              undefined,
              1,
            );
          }
        }
      }
      return {
        ...prev,
        cards,
        theory: {
          ...prev.theory,
          [meta.slug]: {
            slug: meta.slug,
            completed: next,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const readyList = THEORY_CHAPTERS.filter((c) => c.status === 'ready');
  const currentIdx = readyList.findIndex((c) => c.slug === meta.slug);
  const prevChapter = currentIdx > 0 ? readyList[currentIdx - 1] : undefined;
  const nextChapter =
    currentIdx >= 0 && currentIdx < readyList.length - 1 ? readyList[currentIdx + 1] : undefined;

  const relatedLessons = meta.relatedLessonSlugs
    .map((slug) => getLessonMeta(slug))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const primaryReadyLesson = relatedLessons.find((l) => l.status === 'ready');

  const renderBlock = (block: TheoryBlock, idx: number) => {
    switch (block.kind) {
      case 'prose':
        return (
          <div key={idx} className="space-y-3.5 text-[15px] sm:text-[15.5px] text-ink-soft leading-[1.75]">
            {block.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        );

      case 'callout': {
        const style = CALLOUT_STYLES[block.tone];
        const Icon = style.Icon;
        return (
          <aside key={idx} className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${style.boxCls}`}>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-wider ${style.badgeCls}`}
              >
                <Icon className="w-3 h-3" />
                {style.badge}
              </span>
              <h4 className="font-display text-lg font-bold text-ink">{block.title}</h4>
            </div>
            <div className="space-y-2 text-sm text-ink-soft leading-relaxed">
              {block.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </aside>
        );
      }

      case 'formula':
        return (
          <div key={idx} className="rounded-2xl border border-line-strong bg-paper/80 p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-demand">
              <Sigma className="w-3.5 h-3.5" />
              {block.label}
            </div>
            <div className="rounded-xl bg-sheet border border-demand-line px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-demand overflow-x-auto tabular-nums">
              {block.expression}
            </div>
            <dl className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              {block.legend.map((item, i) => (
                <div key={i} className="flex items-baseline gap-2">
                  <dt className="font-mono font-bold text-ink shrink-0">{item.symbol}:</dt>
                  <dd className="text-ink-soft leading-snug">{item.meaning}</dd>
                </div>
              ))}
            </dl>
            {block.derivationSteps && block.derivationSteps.length > 0 && (
              <div className="pt-2.5 border-t border-line space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Dedução e propriedades passo a passo
                </div>
                <ul className="space-y-1 text-xs text-ink-soft leading-relaxed">
                  {block.derivationSteps.map((step, i) => (
                    <li key={i} className="font-mono text-[11.5px]">
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );

      case 'table':
        return (
          <figure key={idx} className="space-y-2">
            <figcaption className="font-mono text-[11px] font-semibold text-muted">
              {block.caption}
            </figcaption>
            <div className="overflow-x-auto rounded-2xl border border-line bg-sheet">
              <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                <thead>
                  <tr className="bg-panel/80 border-b border-line">
                    {block.headers.map((h, i) => (
                      <th key={i} className="px-3.5 py-2.5 font-mono text-[11px] font-semibold text-ink">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-paper/50 transition-colors">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 align-top leading-relaxed ${
                            cIdx === 0 ? 'font-semibold text-ink' : 'text-ink-soft'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </figure>
        );

      case 'diagram':
        return (
          <figure
            key={idx}
            className="rounded-2xl border border-line bg-paper/65 stage-grid p-4 sm:p-5 space-y-3"
          >
            <div className="font-mono text-[11px] font-semibold text-ink">{block.title}</div>
            <div className="rounded-xl bg-sheet/90 border border-line p-2 sm:p-3">
              <TheoryDiagrams diagramId={block.diagramId} title={block.title} />
            </div>
            <figcaption className="text-xs text-muted leading-relaxed">{block.caption}</figcaption>
          </figure>
        );
    }
  };

  return (
    <div className="flex-1 flex min-h-0">
      <ChapterTree
        currentTheorySlug={meta.slug}
        mobileOpen={drawerOpen}
        onCloseMobile={() => setDrawerOpen(false)}
      />

      <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-5 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_240px] gap-7 items-start">
          {/* MAIN TEXTBOOK COLUMN */}
          <div className="min-w-0 space-y-7">
            {/* Chapter Header Card */}
            <header className="card-sheet p-6 sm:p-8 stage-grid space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap font-mono text-[10.5px]">
                  <a
                    href="/teoria"
                    className="px-2.5 py-0.5 rounded-full bg-demand-soft border border-demand-line text-demand font-semibold hover:opacity-85"
                  >
                    00. Marco Zero
                  </a>
                  <span className="text-muted">
                    Parte {meta.part} · {meta.partTitle}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warn-soft border border-warn-line text-warn font-mono text-[10px] font-semibold">
                  <Clock className="w-3 h-3" /> ~{meta.readingMin} min de estudo
                </span>
              </div>

              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-supply font-bold">
                  Capítulo Teórico {String(meta.chapterNumber).padStart(2, '0')}
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight mt-1">
                  {meta.title}
                </h1>
                <p className="text-sm sm:text-base text-muted mt-2 leading-relaxed">
                  {meta.subtitle}
                </p>
              </div>

              <blockquote className="rounded-xl bg-sheet/90 border-l-4 border-l-demand px-4 py-3 text-xs sm:text-sm italic text-ink-soft leading-relaxed">
                {chapter.epigraph}
              </blockquote>

              {/* Bridge pill to interactive lab */}
              {primaryReadyLesson && (
                <div className="pt-1 flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs text-muted">
                    Este capítulo fundamenta o laboratório prático{' '}
                    <strong className="text-ink">{primaryReadyLesson.title}</strong>.
                  </span>
                  <a
                    href={`/licao/${primaryReadyLesson.slug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sheet border border-line-strong text-xs font-semibold text-ink hover:bg-panel transition-colors"
                  >
                    <FlaskConical className="w-3.5 h-3.5 text-eq" />
                    Abrir laboratório interativo →
                  </a>
                </div>
              )}
            </header>

            {/* Key Takeaways Box */}
            <section className="card-sheet p-5 sm:p-6 space-y-3">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-eq flex items-center gap-1.5">
                <BookMarked className="w-3.5 h-3.5" />
                Teses-chave deste capítulo (Marco Zero)
              </div>
              <ul className="space-y-2 text-sm text-ink-soft leading-relaxed">
                {chapter.keyTakeaways.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-eq mt-0.5">
                      {i + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Theoretical Sections */}
            {chapter.sections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="card-sheet p-5 sm:p-7 space-y-5 scroll-mt-20"
              >
                <div className="border-b border-line pb-3">
                  <span className="font-mono text-xs font-bold text-demand">
                    SEÇÃO {sec.code}
                  </span>
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold text-ink leading-snug mt-0.5">
                    {sec.title}
                  </h2>
                </div>
                <div className="space-y-5">
                  {sec.blocks.map((block, idx) => renderBlock(block, idx))}
                </div>
              </section>
            ))}

            {/* Commented Questions (Vasconcellos style + SM-2) */}
            <CommentedQuestions
              chapterSlug={meta.slug}
              domain={meta.domain}
              questions={chapter.questions}
            />

            {/* Completion & Bridge to Interactive Lab */}
            <section className="card-sheet p-6 sm:p-7 space-y-5 stage-grid">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-ink">
                    Concluiu a leitura e as questões deste capítulo?
                  </h3>
                  <p className="text-xs sm:text-sm text-muted">
                    Marque como estudado para registrar no seu progresso local e alimentar a fila
                    diária de revisão espaçada.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={toggleCompleted}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold btn-tactile shrink-0 ${
                    completed ? 'bg-eq text-white' : 'bg-eq-soft text-eq'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {completed ? 'Capítulo concluído ✓' : 'Marcar capítulo como estudado'}
                </button>
              </div>

              {primaryReadyLesson && (
                <div className="rounded-2xl bg-sheet border-2 border-ink p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-demand font-bold">
                      Da teoria para a simulação visual
                    </span>
                    <div className="font-display text-lg font-bold text-ink">
                      Praticar na Lição #{String(primaryReadyLesson.order).padStart(2, '0')}:{' '}
                      {primaryReadyLesson.title}
                    </div>
                    <p className="text-xs text-muted">{primaryReadyLesson.subtitle}</p>
                  </div>
                  <a
                    href={`/licao/${primaryReadyLesson.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-demand-soft text-demand text-xs sm:text-sm font-semibold btn-tactile shrink-0"
                  >
                    <FlaskConical className="w-4 h-4" />
                    Ir para o laboratório →
                  </a>
                </div>
              )}

              {/* Prev / Next Theory Chapter */}
              <div className="pt-2 border-t border-line flex items-center justify-between gap-3 flex-wrap">
                {prevChapter ? (
                  <a
                    href={`/teoria/${prevChapter.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-demand"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Cap. {String(prevChapter.chapterNumber).padStart(2, '0')}: {prevChapter.title}
                  </a>
                ) : (
                  <a
                    href="/teoria"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-demand"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Sumário do Marco Zero
                  </a>
                )}

                {nextChapter && (
                  <a
                    href={`/teoria/${nextChapter.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-demand hover:underline ml-auto"
                  >
                    Cap. {String(nextChapter.chapterNumber).padStart(2, '0')}: {nextChapter.title}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </section>
          </div>

          {/* RIGHT STICKY TOC (Desktop XL) */}
          <aside className="hidden xl:block sticky top-18 space-y-3">
            <div className="card-sheet p-4 space-y-3">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted flex items-center gap-1.5">
                <ListTree className="w-3.5 h-3.5 text-demand" />
                Neste capítulo
              </div>
              <nav aria-label="Seções do capítulo" className="space-y-1.5 text-xs">
                {chapter.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block px-2.5 py-1.5 rounded-lg text-ink-soft hover:bg-panel hover:text-ink transition-colors leading-snug"
                  >
                    <span className="font-mono text-[10.5px] text-demand font-semibold mr-1.5">
                      {sec.code}
                    </span>
                    {sec.title}
                  </a>
                ))}
                <a
                  href="#questoes-comentadas"
                  className="block px-2.5 py-1.5 rounded-lg font-semibold text-supply hover:bg-supply-soft/50 transition-colors"
                >
                  Questões comentadas ({chapter.questions.length})
                </a>
              </nav>

              <div className="pt-2.5 border-t border-line space-y-2">
                <button
                  type="button"
                  onClick={toggleCompleted}
                  className={`w-full px-3 py-2 rounded-xl font-mono text-[11px] font-semibold border transition-colors ${
                    completed
                      ? 'bg-eq-soft text-eq border-eq-line'
                      : 'bg-sheet text-ink border-line-strong hover:bg-panel'
                  }`}
                >
                  {completed ? '✓ Estudado' : 'Marcar como estudado'}
                </button>
                {primaryReadyLesson && (
                  <a
                    href={`/licao/${primaryReadyLesson.slug}`}
                    className="block text-center px-3 py-2 rounded-xl bg-demand-soft text-demand border border-demand-line font-mono text-[11px] font-semibold hover:opacity-90"
                  >
                    Lab #{String(primaryReadyLesson.order).padStart(2, '0')} →
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

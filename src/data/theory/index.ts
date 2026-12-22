import { getLessonMeta } from '../curriculum';
import { getLessonData } from '../lessons';
import type { QuizQuestion } from '../lessonTypes';
import { getTheoryChapterMeta } from '../theoryCatalog';
import type { TheoryChapterData, TheoryQuestion } from '../theoryTypes';
import { CAP01_INTRODUCAO } from './cap01Introducao';
import { CAP02_OFERTA_DEMANDA } from './cap02OfertaDemanda';
import { CAP03_ELASTICIDADES } from './cap03Elasticidades';
import { CAP07_ESTRUTURAS_MERCADO } from './cap07EstruturasMercado';
import { CAP08_FALHAS_MERCADO } from './cap08FalhasMercado';
import { CAP18_SETOR_PUBLICO } from './cap18SetorPublico';
import { CAP19_TEORIA_REGULACAO } from './cap19TeoriaRegulacao';
import { CAP20_MODELOS_REGULATORIOS } from './cap20ModelosRegulatorios';

export const THEORY_BY_SLUG: Record<string, TheoryChapterData> = {
  [CAP01_INTRODUCAO.slug]: CAP01_INTRODUCAO,
  [CAP02_OFERTA_DEMANDA.slug]: CAP02_OFERTA_DEMANDA,
  [CAP03_ELASTICIDADES.slug]: CAP03_ELASTICIDADES,
  [CAP07_ESTRUTURAS_MERCADO.slug]: CAP07_ESTRUTURAS_MERCADO,
  [CAP08_FALHAS_MERCADO.slug]: CAP08_FALHAS_MERCADO,
  [CAP18_SETOR_PUBLICO.slug]: CAP18_SETOR_PUBLICO,
  [CAP19_TEORIA_REGULACAO.slug]: CAP19_TEORIA_REGULACAO,
  [CAP20_MODELOS_REGULATORIOS.slug]: CAP20_MODELOS_REGULATORIOS,
};

export function getTheoryChapterData(slug: string): TheoryChapterData | undefined {
  return THEORY_BY_SLUG[slug];
}

export function getAllReadyTheoryChapters(): TheoryChapterData[] {
  return Object.values(THEORY_BY_SLUG);
}

export function theoryQuestionToQuizQuestion(tq: TheoryQuestion): QuizQuestion {
  return {
    id: tq.id,
    kind: 'mcq',
    prompt: tq.prompt,
    topic: tq.topic,
    source: tq.sourceLabel,
    options: tq.options.map((opt) => ({
      id: opt.id,
      label: `${opt.letter}) ${opt.label}`,
      correct: opt.correct,
      whyWrong: opt.commentary,
      reasoning: tq.masterSolution,
    })),
  };
}

/**
 * Resolves a human-readable title and href for either an interactive lesson slug
 * or a Marco Zero theory chapter slug.
 */
export function resolveContentSource(slug: string): {
  title: string;
  href: string;
  badge: string;
} {
  const lessonMeta = getLessonMeta(slug);
  if (lessonMeta) {
    return {
      title: lessonMeta.title,
      href: `/licao/${lessonMeta.slug}`,
      badge: `Lição #${String(lessonMeta.order).padStart(2, '0')}`,
    };
  }
  const theoryMeta = getTheoryChapterMeta(slug);
  if (theoryMeta) {
    return {
      title: `Cap. ${String(theoryMeta.chapterNumber).padStart(2, '0')} — ${theoryMeta.title}`,
      href: `/teoria/${theoryMeta.slug}`,
      badge: `Marco Zero · Cap. ${String(theoryMeta.chapterNumber).padStart(2, '0')}`,
    };
  }
  return { title: slug, href: '/', badge: 'Margem' };
}

/**
 * Resolves an SM-2 card question from either an interactive lesson quiz
 * or a Marco Zero theory chapter's commented questions.
 */
export function resolveQuizQuestionAnywhere(
  sourceSlug: string,
  questionId: string,
): QuizQuestion | undefined {
  const lesson = getLessonData(sourceSlug);
  if (lesson) {
    const found = lesson.quiz.find((q) => q.id === questionId);
    if (found) return found;
  }

  const chapter = getTheoryChapterData(sourceSlug);
  if (chapter) {
    const tq = chapter.questions.find((q) => q.id === questionId);
    if (tq) return theoryQuestionToQuizQuestion(tq);
  }

  // Fallback scan across all lessons and theory chapters
  for (const ch of Object.values(THEORY_BY_SLUG)) {
    const tq = ch.questions.find((q) => q.id === questionId);
    if (tq) return theoryQuestionToQuizQuestion(tq);
  }

  return undefined;
}

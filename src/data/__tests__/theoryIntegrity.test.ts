import { describe, expect, it } from 'vitest';
import { CURRICULUM } from '../curriculum';
import { getAllReadyLessons } from '../lessons';
import { THEORY_CHAPTERS, THEORY_PARTS, getReadyTheoryForLesson } from '../theoryCatalog';
import {
  getAllReadyTheoryChapters,
  getTheoryChapterData,
  resolveContentSource,
  resolveQuizQuestionAnywhere,
} from '../theory';
import { importStateJson } from '@/lib/storage';

describe('Marco Zero theory chapters integrity', () => {
  it('defines all 20 chapters sequentially across Parts I, II, III, and IV', () => {
    expect(THEORY_CHAPTERS).toHaveLength(20);
    expect(THEORY_PARTS.map((p) => p.part)).toEqual(['I', 'II', 'III', 'IV']);

    const curriculumSlugs = new Set(CURRICULUM.map((l) => l.slug));

    THEORY_CHAPTERS.forEach((ch, idx) => {
      expect(ch.chapterNumber).toBe(idx + 1);
      expect(ch.syllabusTopics.length).toBeGreaterThanOrEqual(4);
      expect(ch.relatedLessonSlugs.length).toBeGreaterThan(0);
      for (const lSlug of ch.relatedLessonSlugs) {
        expect(curriculumSlugs.has(lSlug)).toBe(true);
      }
    });
  });

  it('provides complete textbook sections, diagrams, tables, formulas, and commented questions for ready chapters', () => {
    const readyMeta = THEORY_CHAPTERS.filter((c) => c.status === 'ready');
    expect(readyMeta.map((c) => c.slug)).toEqual([
      'introducao-a-economia',
      'demanda-oferta-equilibrio',
      'elasticidades-teoria',
      'estruturas-de-mercado-teoria',
      'falhas-de-mercado-bem-estar',
      'economia-setor-publico',
      'estado-regulador-teorias-regulacao',
      'modelos-regulatorios',
    ]);

    for (const meta of readyMeta) {
      const data = getTheoryChapterData(meta.slug);
      expect(data).toBeDefined();
      expect(data!.keyTakeaways.length).toBeGreaterThanOrEqual(4);
      expect(data!.sections.length).toBeGreaterThanOrEqual(4);
      expect(data!.questions.length).toBeGreaterThanOrEqual(8);

      const allBlocks = data!.sections.flatMap((s) => s.blocks);
      expect(allBlocks.some((b) => b.kind === 'formula')).toBe(true);
      expect(allBlocks.some((b) => b.kind === 'table')).toBe(true);
      expect(allBlocks.some((b) => b.kind === 'diagram')).toBe(true);
      expect(allBlocks.some((b) => b.kind === 'callout')).toBe(true);
    }
  });

  it('has globally unique question IDs and complete a-e commentaries without colliding with lesson quizzes', () => {
    const seenIds = new Set<string>();
    for (const lesson of getAllReadyLessons()) {
      for (const q of lesson.quiz) {
        seenIds.add(q.id);
      }
    }

    for (const ch of getAllReadyTheoryChapters()) {
      for (const q of ch.questions) {
        expect(seenIds.has(q.id)).toBe(false);
        seenIds.add(q.id);

        expect(q.masterSolution.trim().length).toBeGreaterThan(20);
        expect(q.options.map((o) => o.letter)).toEqual(['a', 'b', 'c', 'd', 'e']);
        expect(q.options.filter((o) => o.correct)).toHaveLength(1);

        for (const opt of q.options) {
          expect(opt.label.trim().length).toBeGreaterThan(3);
          expect(opt.commentary.trim().length).toBeGreaterThan(15);
        }

        const resolved = resolveQuizQuestionAnywhere(ch.slug, q.id);
        expect(resolved).toBeDefined();
        expect(resolved?.id).toBe(q.id);
      }

      const src = resolveContentSource(ch.slug);
      expect(src.href).toBe(`/teoria/${ch.slug}`);
    }
  });

  it('links each active interactive lesson back to its Marco Zero chapter', () => {
    expect(getReadyTheoryForLesson('escassez-custo-oportunidade')?.slug).toBe(
      'introducao-a-economia',
    );
    expect(getReadyTheoryForLesson('oferta-e-demanda')?.slug).toBe('demanda-oferta-equilibrio');
    expect(getReadyTheoryForLesson('elasticidades')?.slug).toBe('elasticidades-teoria');
    expect(getReadyTheoryForLesson('estruturas-de-mercado')?.slug).toBe(
      'estruturas-de-mercado-teoria',
    );
    expect(getReadyTheoryForLesson('externalidades-bens-publicos')?.slug).toBe(
      'falhas-de-mercado-bem-estar',
    );
    expect(getReadyTheoryForLesson('governo-estabilizacao-desenvolvimento')?.slug).toBe(
      'economia-setor-publico',
    );
    expect(getReadyTheoryForLesson('regulacao-monopolio-price-cap')?.slug).toBe(
      'estado-regulador-teorias-regulacao',
    );
  });

  it('maintains backward compatibility when importing legacy v1 JSON without theory key', () => {
    const legacyRaw = JSON.stringify({
      version: 1,
      lessons: {},
      cards: {},
      attempts: [],
      feynman: {},
      recentLessons: [],
    });
    const parsed = importStateJson(legacyRaw);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.theory).toEqual({});
    }
  });
});

import { describe, expect, it } from 'vitest';
import { CURRICULUM } from '../curriculum';
import { getAllReadyLessons } from '../lessons';

describe('lessons curriculum and quiz integrity', () => {
  const readyLessons = getAllReadyLessons();

  it('matches stepsCount in CURRICULUM with lesson.steps.length', () => {
    for (const lesson of readyLessons) {
      const meta = CURRICULUM.find((m) => m.slug === lesson.slug);
      expect(meta).toBeDefined();
      expect(meta?.status).toBe('ready');
      expect(meta?.stepsCount).toBe(lesson.steps.length);
    }
  });

  it('has unique quiz question ids and valid MCQ options', () => {
    const seenIds = new Set<string>();
    for (const lesson of readyLessons) {
      expect(lesson.quiz.length).toBeGreaterThan(0);
      for (const q of lesson.quiz) {
        expect(seenIds.has(q.id)).toBe(false);
        seenIds.add(q.id);

        if (q.kind === 'mcq') {
          expect(q.options && q.options.length).toBeGreaterThanOrEqual(3);
          const correctCount = q.options!.filter((o) => o.correct).length;
          expect(correctCount).toBe(1);
        } else {
          expect(q.sampleAnswer).toBeTruthy();
        }
      }
    }
  });

  it('includes at least 10 FGV or CEBRASPE exam questions across every ready lesson', () => {
    for (const lesson of readyLessons) {
      const examCount = lesson.quiz.filter(
        (q) => q.source?.startsWith('FGV') || q.source?.startsWith('CEBRASPE'),
      ).length;
      expect(examCount).toBeGreaterThanOrEqual(10);
    }
  });
});

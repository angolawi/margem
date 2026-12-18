import { describe, expect, it } from 'vitest';
import { addDays, createSm2Card, isDue, reviewSm2Card } from '../sm2';
import { buildInterleavedQueue } from '../reviewQueue';

describe('SM-2 spaced repetition', () => {
  it('increases interval on consecutive successful recalls', () => {
    const c0 = createSm2Card(
      { id: 'q1', lessonSlug: 'oferta-e-demanda', domain: 'micro', kind: 'quiz' },
      '2026-12-01',
      0,
    );
    const c1 = reviewSm2Card(c0, 4, '2026-12-01');
    expect(c1.repetitions).toBe(1);
    expect(c1.intervalDays).toBe(1);
    expect(c1.dueDate).toBe('2026-12-02');

    const c2 = reviewSm2Card(c1, 5, '2026-12-02');
    expect(c2.repetitions).toBe(2);
    expect(c2.intervalDays).toBe(6);
    expect(c2.dueDate).toBe('2026-12-08');

    const c3 = reviewSm2Card(c2, 4, '2026-12-08');
    expect(c3.repetitions).toBe(3);
    expect(c3.intervalDays).toBeGreaterThan(6);
  });

  it('resets repetitions and interval when quality < 3', () => {
    const c0 = createSm2Card(
      { id: 'q1', lessonSlug: 'oferta-e-demanda', domain: 'micro', kind: 'quiz' },
      '2026-12-01',
      0,
    );
    const c2 = reviewSm2Card(reviewSm2Card(c0, 5, '2026-12-01'), 5, '2026-12-02');
    const failed = reviewSm2Card(c2, 2, '2026-12-08');
    expect(failed.repetitions).toBe(0);
    expect(failed.intervalDays).toBe(1);
    expect(failed.dueDate).toBe('2026-12-09');
  });

  it('never drops easeFactor below 1.3', () => {
    let card = createSm2Card(
      { id: 'q1', lessonSlug: 'oferta-e-demanda', domain: 'micro', kind: 'quiz' },
      '2026-12-01',
      0,
    );
    for (let i = 0; i < 10; i++) {
      card = reviewSm2Card(card, 0, addDays('2026-12-01', i));
    }
    expect(card.easeFactor).toBeGreaterThanOrEqual(1.3);
  });

  it('checks due status accurately', () => {
    const due = createSm2Card(
      { id: 'a', lessonSlug: 'x', domain: 'micro', kind: 'quiz' },
      '2026-12-01',
      0,
    );
    const future = createSm2Card(
      { id: 'b', lessonSlug: 'x', domain: 'micro', kind: 'quiz' },
      '2026-12-01',
      5,
    );
    expect(isDue(due, '2026-12-01')).toBe(true);
    expect(isDue(future, '2026-12-01')).toBe(false);
  });
});

describe('interleaved review queue', () => {
  it('alternates micro and macro cards instead of blocking by topic', () => {
    const today = '2026-12-10';
    const cards = [
      createSm2Card({ id: 'm1', lessonSlug: 'oferta-e-demanda', domain: 'micro', kind: 'quiz' }, '2026-12-01', 0),
      createSm2Card({ id: 'm2', lessonSlug: 'oferta-e-demanda', domain: 'micro', kind: 'quiz' }, '2026-12-01', 0),
      createSm2Card({ id: 'm3', lessonSlug: 'elasticidades', domain: 'micro', kind: 'quiz' }, '2026-12-01', 0),
      createSm2Card({ id: 'M1', lessonSlug: 'multiplicador', domain: 'macro', kind: 'quiz' }, '2026-12-01', 0),
      createSm2Card({ id: 'M2', lessonSlug: 'selic-moeda', domain: 'macro', kind: 'quiz' }, '2026-12-01', 0),
    ];
    const queue = buildInterleavedQueue(cards, today);
    const domains = queue.map((c) => c.domain);
    expect(domains[0]).not.toBe(domains[1]);
    expect(domains[1]).not.toBe(domains[2]);
    expect(domains[2]).not.toBe(domains[3]);
  });

  it('alternates card kind when all due cards share a single lesson', () => {
    const today = '2026-12-10';
    const cards = [
      createSm2Card({ id: 'q1', lessonSlug: 'oferta-e-demanda', domain: 'micro', kind: 'quiz' }, '2026-12-01', 0),
      createSm2Card({ id: 'q2', lessonSlug: 'oferta-e-demanda', domain: 'micro', kind: 'quiz' }, '2026-12-01', 0),
      createSm2Card({ id: 'f1', lessonSlug: 'oferta-e-demanda', domain: 'micro', kind: 'feynman' }, '2026-12-01', 0),
    ];
    const queue = buildInterleavedQueue(cards, today);
    expect(queue.map((c) => c.kind)).toEqual(['feynman', 'quiz', 'quiz']);
  });
});

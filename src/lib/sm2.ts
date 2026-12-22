/**
 * Simplified SM-2 spaced repetition algorithm.
 * Quality scale (0–5):
 *   0 = esqueci totalmente
 *   1 = errei, lembrei ao ver
 *   2 = errei por pouco
 *   3 = acertei com esforço
 *   4 = acertei bem
 *   5 = acertei com facilidade
 */
import type { Domain } from '@/data/curriculum';

export type ReviewQuality = 0 | 1 | 2 | 3 | 4 | 5;

export interface Sm2Card {
  id: string;
  lessonSlug: string;
  domain: Domain;
  kind: 'quiz' | 'feynman' | 'misconception';
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  /** ISO date string (YYYY-MM-DD) for next review */
  dueDate: string;
  lastReviewedAt?: string;
}

const MIN_EASE = 1.3;
const INITIAL_EASE = 2.5;

export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y!, (m ?? 1) - 1, (d ?? 1) + days);
  return toDateKey(dt);
}

export function createSm2Card(
  meta: Pick<Sm2Card, 'id' | 'lessonSlug' | 'domain' | 'kind'>,
  todayKey: string = toDateKey(),
  initialDelayDays = 1,
): Sm2Card {
  return {
    ...meta,
    repetitions: 0,
    intervalDays: initialDelayDays,
    easeFactor: INITIAL_EASE,
    dueDate: addDays(todayKey, initialDelayDays),
  };
}

export function reviewSm2Card(
  card: Sm2Card,
  quality: ReviewQuality,
  todayKey: string = toDateKey(),
): Sm2Card {
  let { repetitions, intervalDays, easeFactor } = card;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
    repetitions += 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < MIN_EASE) easeFactor = MIN_EASE;
  easeFactor = Math.round(easeFactor * 100) / 100;

  return {
    ...card,
    repetitions,
    intervalDays,
    easeFactor,
    dueDate: addDays(todayKey, intervalDays),
    lastReviewedAt: todayKey,
  };
}

export function isDue(card: Sm2Card, todayKey: string = toDateKey()): boolean {
  return card.dueDate <= todayKey;
}

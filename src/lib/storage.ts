import { z } from 'zod';
import type { Sm2Card } from './sm2';

export type ConfidenceLevel = 'low' | 'medium' | 'high';

export interface ConfidenceAttempt {
  id: string;
  itemId: string;
  lessonSlug: string;
  prompt: string;
  confidence: ConfidenceLevel;
  correct: boolean;
  timestamp: string;
}

export interface FeynmanEntry {
  lessonSlug: string;
  text: string;
  checkedPoints: string[];
  checkedPitfalls: string[];
  updatedAt: string;
  /** Previous drafts saved during spaced-repetition rewrites */
  history: Array<{ text: string; savedAt: string }>;
}

export interface LessonProgress {
  slug: string;
  lastStage: string;
  lastStep: number;
  maxStepReached: number;
  completedStages: string[];
  completed: boolean;
  predictionAnswer?: string;
  predictionConfidence?: ConfidenceLevel;
  selfExplanations?: Record<string, string>;
  updatedAt: string;
}

export interface TheoryChapterProgress {
  slug: string;
  completed: boolean;
  updatedAt: string;
}

export interface UserState {
  version: 1;
  lessons: Record<string, LessonProgress>;
  theory: Record<string, TheoryChapterProgress>;
  cards: Record<string, Sm2Card>;
  attempts: ConfidenceAttempt[];
  feynman: Record<string, FeynmanEntry>;
  recentLessons: Array<{ slug: string; step: number; visitedAt: string }>;
}

const STORAGE_KEY = 'margem:state:v1';

export function createEmptyState(): UserState {
  return {
    version: 1,
    lessons: {},
    theory: {},
    cards: {},
    attempts: [],
    feynman: {},
    recentLessons: [],
  };
}

const sm2CardSchema = z.object({
  id: z.string(),
  lessonSlug: z.string(),
  domain: z.enum(['micro', 'macro', 'regulacao']),
  kind: z.enum(['quiz', 'feynman', 'misconception']),
  repetitions: z.number(),
  intervalDays: z.number(),
  easeFactor: z.number(),
  dueDate: z.string(),
  lastReviewedAt: z.string().optional(),
});

const userStateSchema = z.object({
  version: z.literal(1),
  lessons: z.record(
    z.string(),
    z.object({
      slug: z.string(),
      lastStage: z.string(),
      lastStep: z.number(),
      maxStepReached: z.number(),
      completedStages: z.array(z.string()),
      completed: z.boolean(),
      predictionAnswer: z.string().optional(),
      predictionConfidence: z.enum(['low', 'medium', 'high']).optional(),
      selfExplanations: z.record(z.string(), z.string()).optional(),
      updatedAt: z.string(),
    }),
  ),
  theory: z
    .record(
      z.string(),
      z.object({
        slug: z.string(),
        completed: z.boolean(),
        updatedAt: z.string(),
      }),
    )
    .optional()
    .default({}),
  cards: z.record(z.string(), sm2CardSchema),
  attempts: z.array(
    z.object({
      id: z.string(),
      itemId: z.string(),
      lessonSlug: z.string(),
      prompt: z.string(),
      confidence: z.enum(['low', 'medium', 'high']),
      correct: z.boolean(),
      timestamp: z.string(),
    }),
  ),
  feynman: z.record(
    z.string(),
    z.object({
      lessonSlug: z.string(),
      text: z.string(),
      checkedPoints: z.array(z.string()),
      checkedPitfalls: z.array(z.string()),
      updatedAt: z.string(),
      history: z.array(z.object({ text: z.string(), savedAt: z.string() })),
    }),
  ),
  recentLessons: z.array(
    z.object({
      slug: z.string(),
      step: z.number(),
      visitedAt: z.string(),
    }),
  ),
});

export function loadState(): UserState {
  if (typeof window === 'undefined') return createEmptyState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = userStateSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return createEmptyState();
    return parsed.data;
  } catch {
    return createEmptyState();
  }
}

export function saveState(state: UserState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('margem:state-changed'));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function updateState(updater: (prev: UserState) => UserState): UserState {
  const next = updater(loadState());
  saveState(next);
  return next;
}

export function exportStateJson(): string {
  return JSON.stringify(loadState(), null, 2);
}

export function importStateJson(raw: string): { ok: true; state: UserState } | { ok: false; error: string } {
  try {
    const json = JSON.parse(raw);
    const parsed = userStateSchema.safeParse(json);
    if (!parsed.success) {
      return { ok: false, error: 'Arquivo JSON não corresponde ao formato do Margem (v1).' };
    }
    saveState(parsed.data);
    return { ok: true, state: parsed.data };
  } catch {
    return { ok: false, error: 'Não foi possível ler o JSON. Verifique se o arquivo está íntegro.' };
  }
}

export function resetState(): void {
  saveState(createEmptyState());
}

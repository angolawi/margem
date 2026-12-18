import { isDue, toDateKey, type Sm2Card } from './sm2';

/**
 * Builds a daily review queue with **interleaving**:
 * avoids stacking items from the same domain (micro/macro) or same lesson back-to-back
 * whenever alternatives are available.
 */
export function buildInterleavedQueue(
  cards: Sm2Card[],
  todayKey: string = toDateKey(),
  limit = 15,
): Sm2Card[] {
  const due = cards
    .filter((c) => isDue(c, todayKey))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.id.localeCompare(b.id));

  const remaining = [...due];
  const result: Sm2Card[] = [];

  while (remaining.length > 0 && result.length < limit) {
    const prev = result[result.length - 1];
    if (!prev) {
      result.push(remaining.shift()!);
      continue;
    }

    // Prefer different domain (micro <-> macro) AND different lesson
    let idx = remaining.findIndex(
      (c) => c.domain !== prev.domain && c.lessonSlug !== prev.lessonSlug,
    );
    // Fallback: different domain
    if (idx === -1) {
      idx = remaining.findIndex((c) => c.domain !== prev.domain);
    }
    // Fallback: different lesson
    if (idx === -1) {
      idx = remaining.findIndex((c) => c.lessonSlug !== prev.lessonSlug);
    }
    // Fallback: different card kind (e.g., quiz vs feynman)
    if (idx === -1) {
      idx = remaining.findIndex((c) => c.kind !== prev.kind);
    }
    if (idx === -1) idx = 0;

    result.push(remaining.splice(idx, 1)[0]!);
  }

  return result;
}

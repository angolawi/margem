import type { LessonData } from '../lessonTypes';
import { ESCASSEZ } from './escassez';
import { OFERTA_E_DEMANDA } from './ofertaEDemanda';
import { ELASTICIDADES } from './elasticidades';

export const LESSONS_BY_SLUG: Record<string, LessonData> = {
  [ESCASSEZ.slug]: ESCASSEZ,
  [OFERTA_E_DEMANDA.slug]: OFERTA_E_DEMANDA,
  [ELASTICIDADES.slug]: ELASTICIDADES,
};

export function getLessonData(slug: string): LessonData | undefined {
  return LESSONS_BY_SLUG[slug];
}

export function getAllReadyLessons(): LessonData[] {
  return Object.values(LESSONS_BY_SLUG);
}

import type { LessonData } from '../lessonTypes';
import { ESCASSEZ } from './escassez';
import { OFERTA_E_DEMANDA } from './ofertaEDemanda';
import { ELASTICIDADES } from './elasticidades';
import { EXCEDENTE_E_EFICIENCIA } from './excedenteEEficiencia';
import { ESTRUTURAS_DE_MERCADO } from './estruturasDeMercado';
import { FALHAS_DE_MERCADO } from './falhasDeMercado';
import { SETOR_PUBLICO_ESTABILIZACAO } from './setorPublicoEstabilizacao';
import { REGULACAO_MODELOS } from './regulacaoModelos';

export const LESSONS_BY_SLUG: Record<string, LessonData> = {
  [ESCASSEZ.slug]: ESCASSEZ,
  [OFERTA_E_DEMANDA.slug]: OFERTA_E_DEMANDA,
  [ELASTICIDADES.slug]: ELASTICIDADES,
  [EXCEDENTE_E_EFICIENCIA.slug]: EXCEDENTE_E_EFICIENCIA,
  [ESTRUTURAS_DE_MERCADO.slug]: ESTRUTURAS_DE_MERCADO,
  [FALHAS_DE_MERCADO.slug]: FALHAS_DE_MERCADO,
  [SETOR_PUBLICO_ESTABILIZACAO.slug]: SETOR_PUBLICO_ESTABILIZACAO,
  [REGULACAO_MODELOS.slug]: REGULACAO_MODELOS,
};

export function getLessonData(slug: string): LessonData | undefined {
  return LESSONS_BY_SLUG[slug];
}

export function getAllReadyLessons(): LessonData[] {
  return Object.values(LESSONS_BY_SLUG);
}

import type { Domain } from './curriculum';
import type { QuizOption } from './lessonTypes';

export type TheoryPart = 'I' | 'II' | 'III' | 'IV';

export type TheoryPartTitle =
  | 'Introdução à Economia'
  | 'Microeconomia'
  | 'Macroeconomia'
  | 'Setor Público e Regulação';

export interface TheoryChapterMeta {
  slug: string;
  chapterNumber: number;
  part: TheoryPart;
  partTitle: TheoryPartTitle;
  domain: Domain;
  title: string;
  subtitle: string;
  readingMin: number;
  status: 'ready' | 'coming-soon';
  relatedLessonSlugs: string[];
  syllabusTopics: string[];
}

export type TheoryDiagramId =
  | 'circular-flow-dual'
  | 'ppf-concave-vs-linear'
  | 'movement-vs-shift'
  | 'market-disequilibrium-adjustment'
  | 'linear-demand-elasticity-revenue'
  | 'extreme-and-isoelastic-curves'
  | 'monopoly-vs-competition-dwl'
  | 'oligopoly-cournot-reaction'
  | 'goods-rivalry-excludability-matrix'
  | 'pigouvian-tax-externality'
  | 'state-evolution-timeline'
  | 'musgrave-functions-stabilization'
  | 'principal-agent-regulation-chain'
  | 'stigler-capture-equilibrium'
  | 'natural-monopoly-pricing-regimes'
  | 'price-cap-vs-rate-of-return';

export type TheoryCalloutTone = 'definition' | 'axiom' | 'exam-trap' | 'example';

export type TheoryBlock =
  | {
      kind: 'prose';
      paragraphs: string[];
    }
  | {
      kind: 'callout';
      tone: TheoryCalloutTone;
      title: string;
      body: string[];
    }
  | {
      kind: 'formula';
      label: string;
      expression: string;
      legend: Array<{ symbol: string; meaning: string }>;
      derivationSteps?: string[];
    }
  | {
      kind: 'table';
      caption: string;
      headers: string[];
      rows: string[][];
    }
  | {
      kind: 'diagram';
      diagramId: TheoryDiagramId;
      title: string;
      caption: string;
    };

export interface TheorySection {
  id: string;
  code: string;
  title: string;
  blocks: TheoryBlock[];
}

export interface CommentedQuestionOption extends QuizOption {
  letter: 'a' | 'b' | 'c' | 'd' | 'e';
  commentary: string;
}

export interface TheoryQuestion {
  id: string;
  number: number;
  topic: string;
  sourceLabel: string;
  prompt: string;
  options: CommentedQuestionOption[];
  masterSolution: string;
}

export interface TheoryChapterData {
  slug: string;
  epigraph: string;
  keyTakeaways: string[];
  sections: TheorySection[];
  questions: TheoryQuestion[];
}

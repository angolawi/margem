import type { Domain } from './curriculum';
import type { ModelParams, StepVisibility } from '@/engine/types';

export interface StepDiffItem {
  kind: 'add' | 'change' | 'remove';
  text: string;
}

export interface InlinePrediction {
  id: string;
  question: string;
  options: Array<{
    id: string;
    label: string;
    correct: boolean;
    whyWrong: string;
    reasoning: string;
  }>;
}

export interface DiagramStep {
  number: number;
  shortLabel: string;
  tag: 'CONTEXTO' | 'CONCEITO' | 'DESEQUILÍBRIO' | 'EQUILÍBRIO' | 'CHOQUE' | 'FÓRMULA';
  title: string;
  /** Max 3 short sentences for low cognitive load */
  body: string[];
  keyIdea?: { label: string; text: string };
  changes?: StepDiffItem[];
  /** Self-explanation / elaborative interrogation prompt */
  selfExplain?: { question: string; hint: string };
  /** Optional prediction gate shown before revealing this step's shift */
  predictionGate?: InlinePrediction;
  /** Which "Você vai aprender" checklist indices become checked at this step */
  unlocksLearnIndex?: number;
  params: ModelParams;
  visibility: StepVisibility;
}

export interface FadingGap {
  id: string;
  promptBefore: string;
  promptAfter: string;
  answer: string;
  accepted?: string[];
  hint: string;
}

export interface QuizOption {
  id: string;
  label: string;
  correct: boolean;
  whyWrong: string;
  reasoning: string;
}

export interface QuizQuestion {
  id: string;
  kind: 'mcq' | 'open';
  prompt: string;
  topic?: string;
  source?: string;
  options?: QuizOption[];
  sampleAnswer?: string;
  rubric?: string[];
}

export interface PlaygroundSlider {
  param: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: string;
  help: string;
  role: 'demand' | 'supply' | 'neutral';
}

export interface LessonData {
  slug: string;
  domain: Domain;
  modelId: string;
  illustrativeNotice: string;
  youWillLearn: string[];
  prediction: InlinePrediction;
  eli5: {
    analogy: string[]; // max 5 short sentences
    technical: string[];
    formula?: string;
  };
  steps: DiagramStep[];
  playground: {
    intro: string;
    sliders: PlaygroundSlider[];
  };
  fading: {
    worked: {
      scenario: string;
      steps: Array<{ label: string; detail: string; result?: string }>;
    };
    guided: {
      scenario: string;
      gaps: FadingGap[];
    };
    independent: {
      scenario: string;
      questionPrice: string;
      expectedPrice: number;
      questionQty: string;
      expectedQty: number;
      solutionSteps: string[];
    };
  };
  quiz: QuizQuestion[];
  misconceptionIds: string[];
  brazilCase: {
    title: string;
    period: string;
    paragraphs: string[];
    facts: Array<{ metric: string; label: string; source: string; date: string }>;
    takeaway: string;
  };
  feynman: {
    prompt: string;
    keyPoints: Array<{ id: string; text: string }>;
    commonPitfalls: Array<{ id: string; text: string }>;
  };
  summary: [string, string, string];
}

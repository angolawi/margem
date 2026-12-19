import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Clock,
  Info,
  Layers,
  MapPin,
  Signal,
} from 'lucide-react';
import type { LessonData, QuizQuestion } from '@/data/lessonTypes';
import type { LessonMeta } from '@/data/curriculum';
import { getReadyTheoryForLesson } from '@/data/theoryCatalog';
import { MISCONCEPTIONS } from '@/data/misconceptions';
import { evaluateSimulation, getModel, type ModelParams } from '@/engine';
import { loadState, updateState, type ConfidenceLevel } from '@/lib/storage';
import { createSm2Card, reviewSm2Card, type ReviewQuality } from '@/lib/sm2';

import ChapterTree from '@/components/layout/ChapterTree';
import EconStage from '@/components/stage/EconStage';
import IsometricActors from '@/components/stage/IsometricActors';
import KpiStrip from '@/components/stage/KpiStrip';
import PlaybackBar from '@/components/stage/PlaybackBar';
import StepTimeline from '@/components/stage/StepTimeline';

import PredictionCard from './PredictionCard';
import Eli5Card from './Eli5Card';
import GuidePanel from './GuidePanel';
import PlaygroundControls from './PlaygroundControls';
import FadingPractice from './FadingPractice';
import RecoveryQuiz from './RecoveryQuiz';
import FeynmanBox from './FeynmanBox';
import LessonSummary from './LessonSummary';

export type LessonStageKey =
  | 'previsao'
  | 'eli5'
  | 'diagrama'
  | 'brinque'
  | 'exercicios'
  | 'quiz'
  | 'equivocos'
  | 'caso'
  | 'feynman'
  | 'resumo';

const STAGES: Array<{ key: LessonStageKey; label: string; short: string }> = [
  { key: 'previsao', label: '1. Previsão', short: 'Previsão' },
  { key: 'eli5', label: '2. ELI5', short: 'ELI5' },
  { key: 'diagrama', label: '3. Diagrama', short: 'Diagrama' },
  { key: 'brinque', label: '4. Brinque', short: 'Brinque' },
  { key: 'exercicios', label: '5. Exercícios', short: 'Exercícios' },
  { key: 'quiz', label: '6. Quiz', short: 'Quiz' },
  { key: 'equivocos', label: '7. Equívocos', short: 'Equívocos' },
  { key: 'caso', label: '8. Caso BR', short: 'Caso BR' },
  { key: 'feynman', label: '9. Feynman', short: 'Feynman' },
  { key: 'resumo', label: '10. Resumo', short: 'Resumo' },
];

interface Props {
  meta: LessonMeta;
  lesson: LessonData;
  initialStage?: LessonStageKey;
  initialStep?: number;
}

export default function LessonWorkspace({
  meta,
  lesson,
  initialStage = 'diagrama',
  initialStep = 1,
}: Props) {
  const [stage, setStage] = useState<LessonStageKey>(initialStage);
  const [stepNum, setStepNum] = useState<number>(
    Math.min(lesson.steps.length, Math.max(1, initialStep)),
  );
  const [maxStep, setMaxStep] = useState<number>(stepNum);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [resolvedGates, setResolvedGates] = useState<Record<string, boolean>>({});
  const [completedStages, setCompletedStages] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});

  // Playground state
  const defaultParams = useMemo(() => getModel(lesson.modelId).defaultParams, [lesson.modelId]);
  const [playParams, setPlayParams] = useState<ModelParams>(defaultParams);
  const [playGhost, setPlayGhost] = useState<ModelParams | null>(null);
  const [playSurplus, setPlaySurplus] = useState(true);
  const [playFormula, setPlayFormula] = useState(false);

  // Sync mobile drawer toggle from Topbar
  useEffect(() => {
    const onToggle = () => setDrawerOpen((o) => !o);
    window.addEventListener('margem:toggle-drawer', onToggle);
    return () => window.removeEventListener('margem:toggle-drawer', onToggle);
  }, []);

  // Load persisted progress on mount + check URL query ?etapa=
  useEffect(() => {
    const st = loadState();
    const lp = st.lessons[lesson.slug];
    if (lp) {
      setMaxStep((m) => Math.max(m, lp.maxStepReached));
      setCompletedStages(lp.completedStages);
      if (lp.selfExplanations) setNotes(lp.selfExplanations);
    }
    const qs = new URLSearchParams(window.location.search);
    const etapa = qs.get('etapa') as LessonStageKey | null;
    if (etapa && STAGES.some((s) => s.key === etapa)) {
      setStage(etapa);
    }
  }, [lesson.slug]);

  // Persist progress & recent lesson visit
  useEffect(() => {
    setMaxStep((m) => Math.max(m, stepNum));
    updateState((prev) => {
      const existing = prev.lessons[lesson.slug];
      const recent = [
        { slug: lesson.slug, step: stepNum, visitedAt: new Date().toISOString() },
        ...prev.recentLessons.filter((r) => r.slug !== lesson.slug),
      ].slice(0, 6);
      return {
        ...prev,
        recentLessons: recent,
        lessons: {
          ...prev.lessons,
          [lesson.slug]: {
            slug: lesson.slug,
            lastStage: stage,
            lastStep: stepNum,
            maxStepReached: Math.max(existing?.maxStepReached ?? 1, stepNum),
            completedStages: existing?.completedStages ?? [],
            completed: existing?.completed ?? false,
            selfExplanations: existing?.selfExplanations,
            predictionAnswer: existing?.predictionAnswer,
            predictionConfidence: existing?.predictionConfidence,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, [lesson.slug, stage, stepNum]);

  // Keep clean URL synced per lesson & step without full page reload
  useEffect(() => {
    const target =
      stage === 'diagrama'
        ? `/licao/${lesson.slug}/${stepNum}`
        : `/licao/${lesson.slug}?etapa=${stage}`;
    if (window.location.pathname + window.location.search !== target) {
      window.history.replaceState(null, '', target);
    }
  }, [lesson.slug, stage, stepNum]);

  const markStageDone = useCallback(
    (key: LessonStageKey) => {
      setCompletedStages((prev) => (prev.includes(key) ? prev : [...prev, key]));
      updateState((prev) => {
        const existing = prev.lessons[lesson.slug];
        const list = existing?.completedStages ?? [];
        if (list.includes(key)) return prev;
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [lesson.slug]: {
              slug: lesson.slug,
              lastStage: stage,
              lastStep: stepNum,
              maxStepReached: Math.max(existing?.maxStepReached ?? 1, stepNum),
              completedStages: [...list, key],
              completed: existing?.completed ?? false,
              selfExplanations: existing?.selfExplanations,
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [lesson.slug, stage, stepNum],
  );

  const goStage = (next: LessonStageKey) => {
    markStageDone(stage);
    setPlaying(false);
    setStage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goStep = useCallback(
    (n: number) => {
      const clamped = Math.min(lesson.steps.length, Math.max(1, n));
      setStepNum(clamped);
    },
    [lesson.steps.length],
  );

  const currentStep = lesson.steps[stepNum - 1] ?? lesson.steps[0]!;
  const prevStep = stepNum > 1 ? lesson.steps[stepNum - 2] : undefined;
  const nextStep = stepNum < lesson.steps.length ? lesson.steps[stepNum] : undefined;

  const gateBlocked = Boolean(
    currentStep.predictionGate && !resolvedGates[currentStep.predictionGate.id],
  );

  // Auto-play timer
  useEffect(() => {
    if (!playing || stage !== 'diagrama' || gateBlocked) return;
    if (stepNum >= lesson.steps.length) {
      setPlaying(false);
      return;
    }
    const ms = Math.max(1800, 4800 / speed);
    const id = window.setTimeout(() => goStep(stepNum + 1), ms);
    return () => window.clearTimeout(id);
  }, [playing, stage, stepNum, speed, gateBlocked, lesson.steps.length, goStep]);

  // Keyboard shortcuts
  useEffect(() => {
    if (stage !== 'diagrama') return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.metaKey || e.ctrlKey) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goStep(stepNum + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goStep(stepNum - 1);
      } else if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        setStepNum(1);
        setPlaying(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage, stepNum, goStep]);

  // Compute simulation states
  const evaluatedDiagram = useMemo(() => {
    const ghostParams = currentStep.visibility.ghostParams;
    // Compare deltas against ghost baseline when present (e.g. step 9 compares vs E1), else prevStep
    const baselineParams = ghostParams ?? prevStep?.params;
    const baselineVis = ghostParams ? { ...currentStep.visibility, ghostParams: null } : prevStep?.visibility;
    const baselineEval = baselineParams
      ? evaluateSimulation(lesson.modelId, baselineParams, baselineVis)
      : null;

    // When gate is blocked, hold baseline parameters so the answer isn't spoiled yet
    if (gateBlocked && baselineParams) {
      return evaluateSimulation(lesson.modelId, baselineParams, baselineVis);
    }

    return evaluateSimulation(
      lesson.modelId,
      currentStep.params,
      currentStep.visibility,
      baselineEval?.state.kpis ?? null,
    );
  }, [lesson.modelId, currentStep, prevStep, gateBlocked]);

  const evaluatedPlayground = useMemo(() => {
    return evaluateSimulation(lesson.modelId, playParams, {
      showDemand: true,
      showSupply: true,
      showEquilibrium: true,
      showSurplus: playSurplus,
      showRevenue: playSurplus,
      showFeasible: playSurplus,
      showTrade: lesson.modelId === 'ppf' && (playParams.tradePrice ?? 0) > 0.5,
      showObservedPrice: true,
      ghostParams: playGhost,
      ghostLabel: 'Ref',
    });
  }, [lesson.modelId, playParams, playSurplus, playGhost]);

  const unlockedLearn = useMemo(() => {
    let idx = -1;
    for (const s of lesson.steps) {
      if (s.number <= maxStep && typeof s.unlocksLearnIndex === 'number') {
        idx = Math.max(idx, s.unlocksLearnIndex);
      }
    }
    return idx;
  }, [lesson.steps, maxStep]);

  const recordAttempt = (
    itemId: string,
    prompt: string,
    correct: boolean,
    confidence: ConfidenceLevel,
    scheduleSm2: boolean,
  ) => {
    updateState((prev) => {
      const attempt = {
        id: `${itemId}-${Date.now()}`,
        itemId,
        lessonSlug: lesson.slug,
        prompt,
        confidence,
        correct,
        timestamp: new Date().toISOString(),
      };
      const cards = { ...prev.cards };
      if (scheduleSm2) {
        const quality: ReviewQuality = correct
          ? confidence === 'high'
            ? 5
            : confidence === 'medium'
              ? 4
              : 3
          : confidence === 'high'
            ? 1
            : 2;
        const base =
          cards[itemId] ??
          createSm2Card({ id: itemId, lessonSlug: lesson.slug, domain: lesson.domain, kind: 'quiz' }, undefined, 0);
        cards[itemId] = reviewSm2Card(base, quality);
      }
      return {
        ...prev,
        cards,
        attempts: [...prev.attempts, attempt].slice(-200),
      };
    });
  };

  const handleQuizAttempt = (q: QuizQuestion, correct: boolean, confidence: ConfidenceLevel) => {
    recordAttempt(q.id, q.prompt, correct, confidence, true);
  };

  const handleSaveSelfNote = (stepNumber: number, text: string) => {
    setNotes((prev) => ({ ...prev, [stepNumber]: text }));
    updateState((prev) => {
      const existing = prev.lessons[lesson.slug];
      if (!existing) return prev;
      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lesson.slug]: {
            ...existing,
            selfExplanations: { ...(existing.selfExplanations ?? {}), [stepNumber]: text },
          },
        },
      };
    });
  };

  const handleMarkLessonComplete = useCallback(() => {
    updateState((prev) => {
      const existing = prev.lessons[lesson.slug];
      if (existing?.completed) return prev;
      // Ensure baseline SM-2 cards exist even if user skipped quiz
      const cards = { ...prev.cards };
      for (const q of lesson.quiz.slice(0, 2)) {
        if (!cards[q.id]) {
          cards[q.id] = createSm2Card(
            { id: q.id, lessonSlug: lesson.slug, domain: lesson.domain, kind: 'quiz' },
            undefined,
            1,
          );
        }
      }
      return {
        ...prev,
        cards,
        lessons: {
          ...prev.lessons,
          [lesson.slug]: {
            slug: lesson.slug,
            lastStage: 'resumo',
            lastStep: lesson.steps.length,
            maxStepReached: lesson.steps.length,
            completedStages: Array.from(new Set([...(existing?.completedStages ?? []), 'resumo'])),
            completed: true,
            selfExplanations: existing?.selfExplanations,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, [lesson]);

  const lessonMisconceptions = useMemo(
    () => MISCONCEPTIONS.filter((m) => lesson.misconceptionIds.includes(m.id)),
    [lesson.misconceptionIds],
  );

  const relatedTheory = useMemo(() => getReadyTheoryForLesson(lesson.slug), [lesson.slug]);

  const isVisualStage = stage === 'diagrama' || stage === 'brinque';

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex-1 flex min-h-0">
        {/* Left panel: Chapter tree (desktop rail + mobile drawer) */}
        <ChapterTree
          currentSlug={lesson.slug}
          mobileOpen={drawerOpen}
          onCloseMobile={() => setDrawerOpen(false)}
        />

        {/* Main area */}
        <main className="flex-1 min-w-0 px-3 sm:px-5 py-3 pb-24 lg:pb-4 flex flex-col gap-2.5">
          {/* Compact 10-stage strip + 00. Marco Zero bridge */}
          <div className="overflow-x-auto pb-1 -mx-1 px-1">
            <nav aria-label="Etapas da lição" className="flex items-center gap-1 min-w-max">
              {relatedTheory && (
                <>
                  <a
                    href={`/teoria/${relatedTheory.slug}`}
                    title={`Ler base teórica aprofundada: ${relatedTheory.title}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10.5px] font-semibold border bg-demand-soft text-demand border-demand-line hover:opacity-90 transition-opacity"
                  >
                    <BookMarked className="w-3 h-3" />
                    0. Teoria (Cap. {String(relatedTheory.chapterNumber).padStart(2, '0')})
                  </a>
                  <span className="h-3.5 w-px bg-line mx-0.5" aria-hidden="true" />
                </>
              )}
              {STAGES.map((s) => {
                const active = s.key === stage;
                const done = completedStages.includes(s.key);
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setStage(s.key)}
                    aria-current={active ? 'step' : undefined}
                    className={`px-2.5 py-1 rounded-full font-mono text-[10.5px] font-medium border transition-colors ${
                      active
                        ? 'bg-ink text-sheet border-ink font-semibold'
                        : done
                          ? 'bg-eq-soft/70 text-eq border-eq-line'
                          : 'bg-sheet text-muted border-line hover:text-ink hover:bg-panel'
                    }`}
                  >
                    {s.short}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* 3-panel visual workspace (Desktop: Tree | Diagram | Guide; Mobile: Guide above Diagram) */}
          {isVisualStage ? (
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_340px] gap-4 items-start">
              {/* CENTER PANEL: Header + Diagram Card + Timeline (order-2 on mobile, order-1 on desktop) */}
              <div className="order-2 lg:order-1 min-w-0 flex flex-col gap-2.5">
                <div className="card-sheet p-3.5 sm:p-4 flex flex-col gap-3">
                  {/* Lesson header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-mono text-[10.5px] text-muted flex items-center gap-2 flex-wrap">
                        <span>{meta.moduleCode}. {meta.moduleTitle} / Lição {meta.order}</span>
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded-full bg-warn-soft border border-warn-line text-warn text-[9.5px] font-semibold">
                          <Clock className="w-2.5 h-2.5" /> {meta.durationMin}m
                        </span>
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded-full bg-eq-soft border border-eq-line text-eq text-[9.5px] font-semibold">
                          <Signal className="w-2.5 h-2.5" /> {meta.level}
                        </span>
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded-full bg-demand-soft border border-demand-line text-demand text-[9.5px] font-semibold">
                          <Layers className="w-2.5 h-2.5" /> {lesson.steps.length} passos
                        </span>
                      </div>
                      <h1 className="font-display text-2xl sm:text-[26px] font-bold text-ink leading-tight mt-0.5">
                        {meta.title}
                      </h1>
                      <p className="text-xs text-muted line-clamp-1">{meta.subtitle}</p>
                    </div>
                    {stage === 'diagrama' && (
                      <PlaybackBar
                        playing={playing}
                        onTogglePlay={() => setPlaying((p) => !p)}
                        onReplay={() => {
                          setStepNum(1);
                          setPlaying(false);
                        }}
                        speed={speed}
                        onSpeedChange={setSpeed}
                      />
                    )}
                  </div>

                  {/* Diagram stage box */}
                  <div className="rounded-2xl border border-line bg-paper/65 stage-grid p-2.5 sm:p-3.5 flex flex-col gap-2.5 relative">
                    {/* Full-width single-row KPIs */}
                    <KpiStrip
                      kpis={
                        stage === 'diagrama'
                          ? evaluatedDiagram.state.kpis
                          : evaluatedPlayground.state.kpis
                      }
                    />

                    {/* Visual content: actors-only, chart-only, or split */}
                    {stage === 'diagrama' ? (
                      <>
                        {gateBlocked && currentStep.predictionGate ? (
                          <div className="my-2 rounded-2xl bg-sheet border-2 border-warn p-4 sm:p-5 max-w-lg mx-auto shadow-lg">
                            <PredictionCard
                              compact
                              prediction={currentStep.predictionGate}
                              onResolved={({ correct, confidence }) => {
                                recordAttempt(
                                  currentStep.predictionGate!.id,
                                  currentStep.predictionGate!.question,
                                  correct,
                                  confidence,
                                  false,
                                );
                                setResolvedGates((g) => ({
                                  ...g,
                                  [currentStep.predictionGate!.id]: true,
                                }));
                              }}
                              onSkip={() =>
                                setResolvedGates((g) => ({
                                  ...g,
                                  [currentStep.predictionGate!.id]: true,
                                }))
                              }
                            />
                          </div>
                        ) : (
                          <>
                            {currentStep.visibility.mode === 'actors-only' ? (
                              <IsometricActors
                                flows={evaluatedDiagram.state.flows}
                                speed={speed}
                              />
                            ) : (
                              <>
                                <EconStage
                                  state={evaluatedDiagram.state}
                                  ghost={evaluatedDiagram.ghost}
                                  showFormulaCard={currentStep.visibility.showFormulaCard}
                                  speed={speed}
                                  title={`${meta.title} — Passo ${currentStep.number}: ${currentStep.title}`}
                                />
                                {currentStep.visibility.mode === 'split' && (
                                  <div className="border-t border-line/70 pt-1">
                                    <IsometricActors
                                      compact
                                      flows={evaluatedDiagram.state.flows}
                                      speed={speed}
                                    />
                                  </div>
                                )}
                              </>
                            )}
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        <EconStage
                          state={evaluatedPlayground.state}
                          ghost={evaluatedPlayground.ghost}
                          showFormulaCard={playFormula}
                          speed={1.2}
                          title={`${meta.title} — Laboratório interativo`}
                        />
                        <div className="border-t border-line/70 pt-1">
                          <IsometricActors compact flows={evaluatedPlayground.state.flows} />
                        </div>
                      </>
                    )}

                    {/* Clean wrapping legend (data-driven per model) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-line/60 text-[11px] font-mono text-muted">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        {((stage === 'diagrama' ? evaluatedDiagram.state.legend : evaluatedPlayground.state.legend) ?? [
                          { label: 'Demanda (D)', role: 'demand' as const },
                          { label: 'Oferta (O)', role: 'supply' as const },
                          { label: 'Equilíbrio (E)', role: 'eq' as const },
                          { label: 'Fantasma anterior', role: 'ghost' as const },
                        ]).map((item, i) => (
                          <span key={i} className="inline-flex items-center gap-1">
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${
                                item.role === 'demand'
                                  ? 'bg-demand'
                                  : item.role === 'supply'
                                    ? 'bg-supply'
                                    : item.role === 'eq'
                                      ? 'bg-eq'
                                      : item.role === 'warn'
                                        ? 'bg-warn'
                                        : item.role === 'danger'
                                          ? 'bg-danger'
                                          : 'border border-dashed border-muted bg-sheet'
                              }`}
                            />
                            {item.label}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px]">
                        <Info className="w-3 h-3" /> Exemplo ilustrativo
                      </span>
                    </div>
                  </div>
                </div>

                {/* Horizontal step timeline */}
                {stage === 'diagrama' && (
                  <StepTimeline
                    steps={lesson.steps.map((s) => ({ number: s.number, shortLabel: s.shortLabel }))}
                    currentStep={stepNum}
                    onSelect={(n) => {
                      setPlaying(false);
                      goStep(n);
                    }}
                  />
                )}
              </div>

              {/* RIGHT PANEL (Desktop) / TOP PANEL (Mobile): Guide or Playground Controls */}
              <div className="order-1 lg:order-2 min-w-0 lg:sticky lg:top-16">
                {stage === 'diagrama' ? (
                  <GuidePanel
                    key={currentStep.number}
                    step={currentStep}
                    totalSteps={lesson.steps.length}
                    nextStepTitle={nextStep?.shortLabel}
                    youWillLearn={lesson.youWillLearn}
                    unlockedLearn={unlockedLearn}
                    onPrev={() => {
                      setPlaying(false);
                      goStep(stepNum - 1);
                    }}
                    onNext={() => {
                      setPlaying(false);
                      goStep(stepNum + 1);
                    }}
                    savedNote={notes[currentStep.number] ?? ''}
                    onSaveNote={(t) => handleSaveSelfNote(currentStep.number, t)}
                    onNextStage={() => goStage('brinque')}
                    lockedByGate={gateBlocked}
                  />
                ) : (
                  <PlaygroundControls
                    intro={lesson.playground.intro}
                    sliders={lesson.playground.sliders}
                    params={playParams}
                    onChange={(param, value) =>
                      setPlayParams((prev) => ({ ...prev, [param]: value }))
                    }
                    showSurplus={playSurplus}
                    onToggleSurplus={() => setPlaySurplus((s) => !s)}
                    areaToggleLabel={
                      lesson.modelId === 'ppf'
                        ? 'Mostrar região possível'
                        : lesson.modelId === 'elasticity'
                          ? 'Mostrar retângulo de receita (RT)'
                          : 'Mostrar áreas de excedente (EC e EP)'
                    }
                    showFormula={playFormula}
                    onToggleFormula={() => setPlayFormula((f) => !f)}
                    hasGhost={playGhost !== null}
                    onPinGhost={() => setPlayGhost((g) => (g ? null : { ...playParams }))}
                    onReset={() => {
                      setPlayParams(defaultParams);
                      setPlayGhost(null);
                    }}
                    onContinue={() => goStage('exercicios')}
                  />
                )}
              </div>
            </div>
          ) : (
            /* Focused single-column pedagogical stages */
            <div className="py-2 sm:py-4">
              {stage === 'previsao' && (
                <PredictionCard
                  prediction={lesson.prediction}
                  onResolved={({ correct, confidence }) =>
                    recordAttempt(
                      lesson.prediction.id,
                      lesson.prediction.question,
                      correct,
                      confidence,
                      false,
                    )
                  }
                  onSkip={() => goStage('eli5')}
                  ctaLabel="Ver explicação simples (ELI5)"
                  onContinue={() => goStage('eli5')}
                />
              )}

              {stage === 'eli5' && (
                <Eli5Card eli5={lesson.eli5} onContinue={() => goStage('diagrama')} />
              )}

              {stage === 'exercicios' && (
                <FadingPractice fading={lesson.fading} onContinue={() => goStage('quiz')} />
              )}

              {stage === 'quiz' && (
                <RecoveryQuiz
                  questions={lesson.quiz}
                  onAttempt={handleQuizAttempt}
                  onContinue={() => goStage('equivocos')}
                />
              )}

              {stage === 'equivocos' && (
                <div className="card-sheet p-5 sm:p-7 max-w-3xl mx-auto space-y-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-danger-soft border border-danger-line text-danger font-mono text-[10.5px] font-semibold uppercase tracking-wider">
                      <AlertTriangle className="w-3 h-3" />
                      Correção de equívocos comuns
                    </span>
                    <h2 className="font-display text-2xl font-bold text-ink mt-1.5">
                      Três armadilhas clássicas neste tema
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {lessonMisconceptions.map((m) => (
                      <article key={m.id} className="rounded-xl border border-line bg-paper/60 p-4 space-y-2">
                        <div className="text-sm font-semibold text-danger">Mito: {m.myth}</div>
                        <div className="text-sm font-semibold text-eq">Na prática: {m.reality}</div>
                        <p className="text-sm text-ink-soft leading-relaxed">{m.explanation}</p>
                        <p className="text-xs text-muted border-t border-line pt-2">
                          <strong>Brasil:</strong> {m.exampleBr}
                        </p>
                      </article>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => goStage('caso')}
                      className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
                    >
                      Ver caso real brasileiro →
                    </button>
                  </div>
                </div>
              )}

              {stage === 'caso' && (
                <div className="card-sheet p-5 sm:p-7 max-w-3xl mx-auto space-y-5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-eq-soft border border-eq-line text-eq font-mono text-[10.5px] font-semibold uppercase tracking-wider">
                      <MapPin className="w-3 h-3" />
                      Caso real brasileiro · {lesson.brazilCase.period}
                    </span>
                    <span className="font-mono text-[10px] text-muted">Dados verificados</span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-ink">
                    {lesson.brazilCase.title}
                  </h2>

                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {lesson.brazilCase.facts.map((f, i) => (
                      <div key={i} className="rounded-xl bg-panel/70 border border-line p-3 space-y-1">
                        <div className="font-mono text-xl font-bold text-supply tabular-nums">
                          {f.metric}
                        </div>
                        <div className="text-xs text-ink-soft leading-snug">{f.label}</div>
                        <div className="font-mono text-[10px] text-muted pt-1">
                          {f.source} · {f.date}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 text-sm text-ink-soft leading-relaxed">
                    {lesson.brazilCase.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div className="rounded-xl bg-demand-soft/50 border border-demand-line p-3.5 text-sm text-ink-soft">
                    <strong className="text-demand">Conexão com o modelo:</strong>{' '}
                    {lesson.brazilCase.takeaway}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => goStage('feynman')}
                      className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
                    >
                      Explicar com suas palavras (Feynman) →
                    </button>
                  </div>
                </div>
              )}

              {stage === 'feynman' && (
                <FeynmanBox
                  lessonSlug={lesson.slug}
                  domain={lesson.domain}
                  feynman={lesson.feynman}
                  onContinue={() => goStage('resumo')}
                />
              )}

              {stage === 'resumo' && (
                <LessonSummary
                  lessonSlug={lesson.slug}
                  summary={lesson.summary}
                  onMarkComplete={handleMarkLessonComplete}
                />
              )}
            </div>
          )}
        </main>
      </div>

      {/* Mobile sticky bottom navigation bar on Diagram stage */}
      {stage === 'diagrama' && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-paper/95 backdrop-blur border-t border-line px-3 py-2.5 flex items-center gap-2">
          <button
            type="button"
            disabled={stepNum === 1}
            onClick={() => {
              setPlaying(false);
              goStep(stepNum - 1);
            }}
            className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-xl bg-sheet text-ink text-xs font-medium btn-tactile"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Voltar
          </button>

          {stepNum === lesson.steps.length ? (
            <button
              type="button"
              onClick={() => goStage('brinque')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-eq-soft text-eq text-xs font-semibold btn-tactile"
            >
              Ir para Brinque
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                goStep(stepNum + 1);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-eq-soft text-eq text-xs font-semibold btn-tactile truncate"
            >
              <span className="truncate">
                Próximo: {nextStep?.shortLabel ?? ''}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>
      )}
    </MotionConfig>
  );
}

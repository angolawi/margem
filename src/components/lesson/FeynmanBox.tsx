import { useEffect, useState } from 'react';
import { Check, PenLine } from 'lucide-react';
import type { Domain } from '@/data/curriculum';
import type { LessonData } from '@/data/lessonTypes';
import { loadState, updateState } from '@/lib/storage';
import { createSm2Card } from '@/lib/sm2';

interface Props {
  lessonSlug: string;
  domain: Domain;
  feynman: LessonData['feynman'];
  onContinue?: () => void;
  isRewrite?: boolean;
}

export default function FeynmanBox({
  lessonSlug,
  domain,
  feynman,
  onContinue,
  isRewrite = false,
}: Props) {
  const [text, setText] = useState('');
  const [checkedPoints, setCheckedPoints] = useState<string[]>([]);
  const [checkedPitfalls, setCheckedPitfalls] = useState<string[]>([]);
  const [previousText, setPreviousText] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    const entry = loadState().feynman[lessonSlug];
    if (entry) {
      if (isRewrite) {
        setPreviousText(entry.text);
      } else {
        setText(entry.text);
        setCheckedPoints(entry.checkedPoints);
        setCheckedPitfalls(entry.checkedPitfalls);
      }
    }
  }, [lessonSlug, isRewrite]);

  const toggle = (list: string[], id: string, setter: (v: string[]) => void) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const handleSave = () => {
    if (!text.trim()) return;
    const now = new Date().toISOString();
    updateState((prev) => {
      const existing = prev.feynman[lessonSlug];
      const history = existing?.history ? [...existing.history] : [];
      if (isRewrite && existing?.text && existing.text !== text.trim()) {
        history.push({ text: existing.text, savedAt: existing.updatedAt });
      }
      const cardId = `feynman-${lessonSlug}`;
      const cards = { ...prev.cards };
      if (!cards[cardId]) {
        cards[cardId] = createSm2Card(
          { id: cardId, lessonSlug, domain, kind: 'feynman' },
          undefined,
          3,
        );
      }
      return {
        ...prev,
        cards,
        feynman: {
          ...prev.feynman,
          [lessonSlug]: {
            lessonSlug,
            text: text.trim(),
            checkedPoints,
            checkedPitfalls,
            updatedAt: now,
            history,
          },
        },
      };
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const totalChecks = feynman.keyPoints.length + feynman.commonPitfalls.length;
  const doneChecks = checkedPoints.length + checkedPitfalls.length;

  return (
    <div className="card-sheet p-5 sm:p-7 max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-supply-soft border border-supply-line text-supply font-mono text-[10.5px] font-semibold uppercase tracking-wider">
          <PenLine className="w-3 h-3" />
          Técnica Feynman {isRewrite ? '· Reescrita de revisão' : ''}
        </span>
        <span className="font-mono text-xs text-muted tabular-nums">
          Checklist: {doneChecks}/{totalChecks}
        </span>
      </div>

      <h2 className="font-display text-2xl font-bold text-ink">
        {isRewrite ? 'Reescreva com suas palavras (sem olhar a versão anterior)' : 'Ensine para um amigo leigo'}
      </h2>

      <p className="text-sm text-ink-soft leading-relaxed">{feynman.prompt}</p>

      <textarea
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Comece escrevendo como se estivesse tomando um café e explicando a ideia do zero…"
        className="w-full rounded-xl bg-paper border border-line-strong p-3.5 text-sm text-ink placeholder:text-muted leading-relaxed focus:outline-none focus:border-supply"
      />

      {isRewrite && previousText && (
        <details className="rounded-xl bg-panel/60 border border-line p-3 text-xs">
          <summary className="cursor-pointer font-medium text-ink-soft">
            Ver sua versão anterior (depois de terminar de reescrever)
          </summary>
          <p className="mt-2 text-muted whitespace-pre-wrap leading-relaxed">{previousText}</p>
        </details>
      )}

      <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-line">
        <div className="space-y-2">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-eq">
            Pontos-chave que cobri
          </div>
          {feynman.keyPoints.map((pt) => (
            <label key={pt.id} className="flex items-start gap-2 text-xs text-ink-soft cursor-pointer">
              <input
                type="checkbox"
                checked={checkedPoints.includes(pt.id)}
                onChange={() => toggle(checkedPoints, pt.id, setCheckedPoints)}
                className="mt-0.5 accent-eq"
              />
              <span>{pt.text}</span>
            </label>
          ))}
        </div>

        <div className="space-y-2">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-warn">
            Erros comuns que evitei
          </div>
          {feynman.commonPitfalls.map((pf) => (
            <label key={pf.id} className="flex items-start gap-2 text-xs text-ink-soft cursor-pointer">
              <input
                type="checkbox"
                checked={checkedPitfalls.includes(pf.id)}
                onChange={() => toggle(checkedPitfalls, pf.id, setCheckedPitfalls)}
                className="mt-0.5 accent-warn"
              />
              <span>{pf.text}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 flex-wrap pt-2 border-t border-line">
        <button
          type="button"
          disabled={!text.trim()}
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-supply-soft text-supply text-sm font-semibold btn-tactile"
        >
          {savedToast ? <Check className="w-4 h-4" /> : null}
          {savedToast ? 'Salvo e agendado para revisão!' : 'Salvar explicação Feynman'}
        </button>

        {onContinue && (
          <button
            type="button"
            onClick={() => {
              if (text.trim()) handleSave();
              onContinue();
            }}
            className="px-4 py-2 rounded-xl bg-eq-soft text-eq text-sm font-semibold btn-tactile"
          >
            Concluir lição e ver resumo →
          </button>
        )}
      </div>
    </div>
  );
}

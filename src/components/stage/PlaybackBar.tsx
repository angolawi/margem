import { Pause, Play, RotateCcw } from 'lucide-react';

interface Props {
  playing: boolean;
  onTogglePlay: () => void;
  onReplay: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
}

const SPEEDS = [0.5, 1, 1.5, 2];

export default function PlaybackBar({
  playing,
  onTogglePlay,
  onReplay,
  speed,
  onSpeedChange,
}: Props) {
  const nextSpeed = () => {
    const idx = SPEEDS.indexOf(speed);
    onSpeedChange(SPEEDS[(idx + 1) % SPEEDS.length]!);
  };

  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={onReplay}
        title="Repetir do passo 1 (R)"
        aria-label="Repetir do passo 1"
        className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-sheet text-ink text-xs font-medium btn-tactile"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Repetir</span>
      </button>

      <button
        type="button"
        onClick={onTogglePlay}
        title={playing ? 'Pausar (Espaço)' : 'Reproduzir (Espaço)'}
        aria-label={playing ? 'Pausar reprodução automática' : 'Iniciar reprodução automática'}
        className={`inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium btn-tactile ${
          playing ? 'bg-warn-soft text-warn' : 'bg-sheet text-ink'
        }`}
      >
        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        <span className="hidden sm:inline">{playing ? 'Pausar' : 'Play'}</span>
      </button>

      <button
        type="button"
        onClick={nextSpeed}
        title="Alterar velocidade da animação"
        aria-label={`Velocidade ${speed}x. Clique para alterar`}
        className="inline-flex items-center justify-center h-8 min-w-[2.5rem] px-2 rounded-lg bg-sheet text-ink font-mono text-[11px] font-semibold tabular-nums btn-tactile"
      >
        {speed}×
      </button>
    </div>
  );
}

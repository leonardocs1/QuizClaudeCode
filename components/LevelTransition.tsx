import type { Level } from "@/types/question";
import { LEVEL_LABELS } from "@/lib/levelLabels";

interface LevelTransitionProps {
  level: Level;
  onContinue: () => void;
}

export default function LevelTransition({
  level,
  onContinue,
}: LevelTransitionProps) {
  return (
    <div className="flex flex-col items-center gap-6 rounded-2xl bg-white/5 p-8 text-center shadow-lg ring-1 ring-white/10">
      <span className="text-4xl" aria-hidden="true">
        🏆
      </span>
      <p className="text-xl font-bold">
        Nível {LEVEL_LABELS[level]} desbloqueado!
      </p>
      <button
        type="button"
        onClick={onContinue}
        className="rounded-xl bg-accent px-8 py-3 font-bold text-white transition active:scale-95"
      >
        Continuar
      </button>
    </div>
  );
}

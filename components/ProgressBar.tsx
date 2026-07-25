import type { Level } from "@/types/question";
import { LEVEL_LABELS } from "@/lib/levelLabels";

interface ProgressBarProps {
  level: Level;
  positionInLevel: number;
  totalInLevel: number;
}

export default function ProgressBar({
  level,
  positionInLevel,
  totalInLevel,
}: ProgressBarProps) {
  const percent =
    totalInLevel === 0
      ? 0
      : Math.round((positionInLevel / totalInLevel) * 100);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between text-xs text-foreground/70">
        <span>{LEVEL_LABELS[level]}</span>
        <span>
          {positionInLevel}/{totalInLevel}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

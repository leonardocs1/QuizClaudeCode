import type { FinalSummary } from "@/lib/quizLogic";
import { LEVEL_LABELS } from "@/lib/levelLabels";

interface ResultScreenProps {
  summary: FinalSummary;
  onRestart: () => void;
}

const CONFETTI_COLORS = [
  "bg-accent",
  "bg-success",
  "bg-danger",
  "bg-accent-dark",
];

export default function ResultScreen({
  summary,
  onRestart,
}: ResultScreenProps) {
  const totalAnswers = summary.correctCount + summary.wrongCount;
  const correctPercent =
    totalAnswers === 0
      ? 0
      : Math.round((summary.correctCount / totalAnswers) * 100);

  return (
    <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-2xl bg-white/5 p-6 text-center shadow-lg ring-1 ring-white/10 sm:p-8">
      {correctPercent >= 50 && (
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-4">
          {CONFETTI_COLORS.map((color, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`h-3 w-3 rounded-sm ${color} animate-confetti-fall`}
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      )}

      <p className="text-sm font-semibold uppercase tracking-wide text-foreground/60">
        Fim de jogo
      </p>
      <p className="text-4xl font-extrabold tabular-nums">{summary.score} pts</p>

      <span className="rounded-full bg-accent/20 px-4 py-1 text-sm font-semibold text-accent">
        Nível alcançado: {LEVEL_LABELS[summary.highestLevelReached]}
      </span>

      <div className="grid w-full grid-cols-3 gap-3 text-sm">
        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-lg font-bold text-success">
            {summary.correctCount}
          </p>
          <p className="text-foreground/60">Acertos</p>
        </div>
        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-lg font-bold text-danger">
            {summary.wrongCount}
          </p>
          <p className="text-foreground/60">Erros</p>
        </div>
        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-lg font-bold text-accent">
            {summary.maxStreak}
          </p>
          <p className="text-foreground/60">Streak máx.</p>
        </div>
      </div>

      <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-success"
          style={{ width: `${correctPercent}%` }}
        />
        <div
          className="h-full bg-danger"
          style={{ width: `${100 - correctPercent}%` }}
        />
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="rounded-xl bg-accent px-8 py-3 font-bold text-white transition active:scale-95"
      >
        Jogar novamente
      </button>
    </div>
  );
}

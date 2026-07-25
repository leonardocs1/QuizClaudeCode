interface ScoreBoardProps {
  score: number;
  streak: number;
}

export default function ScoreBoard({ score, streak }: ScoreBoardProps) {
  return (
    <div className="flex items-center gap-4 text-sm sm:text-base">
      <span className="font-semibold tabular-nums">{score} pts</span>
      {streak >= 2 && (
        <span className="flex items-center gap-1 font-semibold text-accent">
          🔥 {streak}
        </span>
      )}
    </div>
  );
}

import { INITIAL_LIVES } from "@/lib/quizLogic";

interface LivesIndicatorProps {
  lives: number;
  maxLives?: number;
}

export default function LivesIndicator({
  lives,
  maxLives = INITIAL_LIVES,
}: LivesIndicatorProps) {
  return (
    <div
      className="flex gap-1 text-xl"
      aria-label={`${lives} de ${maxLives} vidas restantes`}
    >
      {Array.from({ length: maxLives }, (_, i) => (
        <span key={i} aria-hidden="true">
          {i < lives ? "❤️" : "🖤"}
        </span>
      ))}
    </div>
  );
}

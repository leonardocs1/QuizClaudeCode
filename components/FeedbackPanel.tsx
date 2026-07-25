interface FeedbackPanelProps {
  isCorrect: boolean;
  explanation: string;
  pointsAwarded: number;
  onNext: () => void;
}

export default function FeedbackPanel({
  isCorrect,
  explanation,
  pointsAwarded,
  onNext,
}: FeedbackPanelProps) {
  return (
    <div
      className={`flex flex-col gap-4 rounded-2xl p-6 shadow-lg ring-1 sm:p-8 ${
        isCorrect
          ? "bg-success/10 ring-success/40 animate-pulse-glow"
          : "bg-danger/10 ring-danger/40 animate-shake"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-3xl" aria-hidden="true">
          {isCorrect ? "✅" : "❌"}
        </span>
        <div>
          <p className="text-lg font-bold">
            {isCorrect ? "Você acertou!" : "Você errou!"}
          </p>
          {isCorrect && pointsAwarded > 0 && (
            <p className="text-sm text-success">+{pointsAwarded} pontos</p>
          )}
        </div>
      </div>
      <p className="text-sm leading-relaxed text-foreground/80 sm:text-base">
        {explanation}
      </p>
      <button
        type="button"
        onClick={onNext}
        className="self-end rounded-xl bg-accent px-6 py-3 font-bold text-white transition active:scale-95"
      >
        Próxima
      </button>
    </div>
  );
}

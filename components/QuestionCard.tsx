interface QuestionCardProps {
  statement: string;
  onAnswer: (answer: boolean) => void;
  disabled?: boolean;
}

export default function QuestionCard({
  statement,
  onAnswer,
  disabled = false,
}: QuestionCardProps) {
  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-white/5 p-6 shadow-lg ring-1 ring-white/10 sm:p-8">
      <p className="text-center text-lg font-medium leading-relaxed sm:text-xl">
        {statement}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => onAnswer(true)}
          disabled={disabled}
          className="flex-1 rounded-xl bg-success px-6 py-4 text-lg font-bold text-white transition active:scale-95 disabled:opacity-50"
        >
          Verdadeiro
        </button>
        <button
          type="button"
          onClick={() => onAnswer(false)}
          disabled={disabled}
          className="flex-1 rounded-xl bg-danger px-6 py-4 text-lg font-bold text-white transition active:scale-95 disabled:opacity-50"
        >
          Falso
        </button>
      </div>
    </div>
  );
}

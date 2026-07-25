import { getQuestions } from "@/lib/data/questionsRepository";
import QuizGame from "@/components/QuizGame";

export default async function QuizPage() {
  const questions = await getQuestions();

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 py-8 sm:py-12">
      <QuizGame initialQuestions={questions} />
    </main>
  );
}

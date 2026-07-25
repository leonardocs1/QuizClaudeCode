"use client";

import { useReducer, useEffect, useRef, useState } from "react";
import type { Question } from "@/types/question";
import {
  type GameState,
  createInitialGameState,
  submitAnswer,
  advanceAfterAnswer,
  confirmLevelTransition,
  getCurrentQuestion,
  getLevelProgress,
  getFinalSummary,
  QUESTION_TIME_LIMIT_MS,
} from "@/lib/quizLogic";
import QuestionCard from "@/components/QuestionCard";
import Timer from "@/components/Timer";
import LivesIndicator from "@/components/LivesIndicator";
import ScoreBoard from "@/components/ScoreBoard";
import ProgressBar from "@/components/ProgressBar";
import FeedbackPanel from "@/components/FeedbackPanel";
import LevelTransition from "@/components/LevelTransition";
import ResultScreen from "@/components/ResultScreen";

type GameAction =
  | { type: "ANSWER"; answer: boolean | null; timeRemainingMs: number }
  | { type: "NEXT" }
  | { type: "CONTINUE_LEVEL" }
  | { type: "RESTART" };

function createReducer(initialQuestions: Question[]) {
  return function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
      case "ANSWER":
        return submitAnswer(state, action.answer, action.timeRemainingMs);
      case "NEXT":
        return advanceAfterAnswer(state);
      case "CONTINUE_LEVEL":
        return confirmLevelTransition(state);
      case "RESTART":
        return createInitialGameState(initialQuestions);
      default:
        return state;
    }
  };
}

interface QuizGameProps {
  initialQuestions: Question[];
}

export default function QuizGame({ initialQuestions }: QuizGameProps) {
  const [state, dispatch] = useReducer(
    createReducer(initialQuestions),
    initialQuestions,
    createInitialGameState,
  );

  const questionStartRef = useRef(0);
  useEffect(() => {
    if (state.status === "playing") {
      questionStartRef.current = Date.now();
    }
  }, [state.status, state.currentIndex]);

  // Resets the answer-submission guard when a new question starts. Adjusted
  // during render (React's recommended pattern for state that tracks a
  // derived value) rather than in an effect, to avoid the extra render pass
  // from calling setState inside an effect body.
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [syncedIndex, setSyncedIndex] = useState(state.currentIndex);
  if (state.status === "playing" && syncedIndex !== state.currentIndex) {
    setSyncedIndex(state.currentIndex);
    setIsSubmitting(false);
  }

  function handleAnswer(answer: boolean | null) {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const elapsed = Date.now() - questionStartRef.current;
    const timeRemainingMs = Math.max(0, QUESTION_TIME_LIMIT_MS - elapsed);
    dispatch({ type: "ANSWER", answer, timeRemainingMs });
  }

  if (state.questions.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/5 p-8 text-center shadow-lg ring-1 ring-white/10">
        <p className="text-lg font-bold">Não foi possível carregar as perguntas.</p>
        <p className="text-sm text-foreground/70">
          Tente novamente mais tarde.
        </p>
      </div>
    );
  }

  if (state.status === "finished") {
    return (
      <ResultScreen
        summary={getFinalSummary(state)}
        onRestart={() => dispatch({ type: "RESTART" })}
      />
    );
  }

  if (state.status === "level-transition") {
    const nextQuestion = getCurrentQuestion(state);
    if (!nextQuestion) return null;
    return (
      <LevelTransition
        level={nextQuestion.level}
        onContinue={() => dispatch({ type: "CONTINUE_LEVEL" })}
      />
    );
  }

  const question = getCurrentQuestion(state);
  if (!question) return null;
  const levelProgress = getLevelProgress(state);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <LivesIndicator lives={state.lives} />
        <ScoreBoard score={state.score} streak={state.streak} />
      </div>

      <ProgressBar
        level={levelProgress.currentLevel}
        positionInLevel={levelProgress.positionInLevel}
        totalInLevel={levelProgress.totalInLevel}
      />

      {state.status === "playing" && (
        <Timer
          key={question.id}
          timeLimitMs={QUESTION_TIME_LIMIT_MS}
          onTimeout={() => handleAnswer(null)}
        />
      )}

      {state.status === "playing" && (
        <QuestionCard
          statement={question.statement}
          onAnswer={handleAnswer}
          disabled={isSubmitting}
        />
      )}

      {state.status === "answered" && (
        <FeedbackPanel
          isCorrect={state.answers[state.answers.length - 1].isCorrect}
          pointsAwarded={state.answers[state.answers.length - 1].pointsAwarded}
          explanation={question.explanation}
          onNext={() => dispatch({ type: "NEXT" })}
        />
      )}
    </div>
  );
}

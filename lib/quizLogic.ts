import type { Level, Question } from "@/types/question";

export const INITIAL_LIVES = 3;
export const QUESTION_TIME_LIMIT_MS = 15000;

export const SCORING = {
  BASE_POINTS: 100,
  MAX_SPEED_BONUS: 50,
  STREAK_BONUS_PER_CORRECT: 10,
  STREAK_BONUS_CAP: 5,
} as const;

export type GameStatus =
  | "playing"
  | "answered"
  | "level-transition"
  | "finished";

export interface AnswerRecord {
  questionId: string;
  userAnswer: boolean | null; // null = timeout
  isCorrect: boolean;
  pointsAwarded: number;
  timeRemainingMs: number;
}

export interface GameState {
  questions: Question[];
  currentIndex: number;
  status: GameStatus;
  lives: number;
  score: number;
  streak: number;
  maxStreak: number;
  correctCount: number;
  wrongCount: number;
  answers: AnswerRecord[];
}

export function createInitialGameState(questions: Question[]): GameState {
  return {
    questions,
    currentIndex: 0,
    status: "playing",
    lives: INITIAL_LIVES,
    score: 0,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    wrongCount: 0,
    answers: [],
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function calculateSpeedBonus(
  timeRemainingMs: number,
  timeLimitMs: number,
): number {
  if (timeLimitMs <= 0) return 0;
  const ratio = clamp(timeRemainingMs / timeLimitMs, 0, 1);
  return Math.round(SCORING.MAX_SPEED_BONUS * ratio);
}

export function calculateStreakBonus(streakBeforeAnswer: number): number {
  return (
    Math.min(streakBeforeAnswer, SCORING.STREAK_BONUS_CAP) *
    SCORING.STREAK_BONUS_PER_CORRECT
  );
}

export function calculatePoints(params: {
  isCorrect: boolean;
  timeRemainingMs: number;
  timeLimitMs: number;
  streakBeforeAnswer: number;
}): number {
  if (!params.isCorrect) return 0;
  return (
    SCORING.BASE_POINTS +
    calculateSpeedBonus(params.timeRemainingMs, params.timeLimitMs) +
    calculateStreakBonus(params.streakBeforeAnswer)
  );
}

export function getCurrentQuestion(state: GameState): Question | undefined {
  return state.questions[state.currentIndex];
}

/**
 * Records the player's answer (or timeout, via userAnswer: null) and moves
 * the game to 'answered'. Does not advance currentIndex — that happens
 * explicitly via advanceAfterAnswer once the player dismisses the feedback.
 */
export function submitAnswer(
  state: GameState,
  userAnswer: boolean | null,
  timeRemainingMs: number,
): GameState {
  if (state.status !== "playing") return state;

  const question = getCurrentQuestion(state);
  if (!question) return state;

  const isCorrect = userAnswer !== null && userAnswer === question.isTrue;
  const pointsAwarded = calculatePoints({
    isCorrect,
    timeRemainingMs,
    timeLimitMs: QUESTION_TIME_LIMIT_MS,
    streakBeforeAnswer: state.streak,
  });
  const newStreak = isCorrect ? state.streak + 1 : 0;

  const answerRecord: AnswerRecord = {
    questionId: question.id,
    userAnswer,
    isCorrect,
    pointsAwarded,
    timeRemainingMs,
  };

  return {
    ...state,
    status: "answered",
    score: state.score + pointsAwarded,
    streak: newStreak,
    maxStreak: Math.max(state.maxStreak, newStreak),
    lives: isCorrect ? state.lives : Math.max(0, state.lives - 1),
    correctCount: state.correctCount + (isCorrect ? 1 : 0),
    wrongCount: state.wrongCount + (isCorrect ? 0 : 1),
    answers: [...state.answers, answerRecord],
  };
}

/**
 * Called when the player dismisses the feedback panel. Ends the game on
 * 0 lives or a completed question list, otherwise advances to the next
 * question directly or via a level-transition interstitial.
 */
export function advanceAfterAnswer(state: GameState): GameState {
  if (state.status !== "answered") return state;

  if (state.lives === 0) {
    return { ...state, status: "finished" };
  }

  const nextIndex = state.currentIndex + 1;
  if (nextIndex >= state.questions.length) {
    return { ...state, currentIndex: nextIndex, status: "finished" };
  }

  const leveledUp =
    state.questions[nextIndex].level !== state.questions[state.currentIndex].level;

  return {
    ...state,
    currentIndex: nextIndex,
    status: leveledUp ? "level-transition" : "playing",
  };
}

export function confirmLevelTransition(state: GameState): GameState {
  if (state.status !== "level-transition") return state;
  return { ...state, status: "playing" };
}

export function isGameOver(state: GameState): boolean {
  return state.status === "finished";
}

export interface LevelProgress {
  currentLevel: Level;
  positionInLevel: number;
  totalInLevel: number;
}

export function getLevelProgress(state: GameState): LevelProgress {
  const index = Math.min(state.currentIndex, state.questions.length - 1);
  const currentLevel = state.questions[index].level;
  const levelQuestions = state.questions.filter(
    (q) => q.level === currentLevel,
  );
  const positionInLevel =
    state.questions.slice(0, index + 1).filter((q) => q.level === currentLevel)
      .length;

  return {
    currentLevel,
    positionInLevel,
    totalInLevel: levelQuestions.length,
  };
}

export interface FinalSummary {
  score: number;
  correctCount: number;
  wrongCount: number;
  maxStreak: number;
  highestLevelReached: Level;
  accuracyPercent: number;
}

export function getFinalSummary(state: GameState): FinalSummary {
  const lastAnsweredIndex = state.answers.length - 1;
  const highestLevelReached =
    state.questions[Math.max(0, lastAnsweredIndex)]?.level ??
    state.questions[0].level;
  const accuracyPercent =
    state.answers.length === 0
      ? 0
      : Math.round((state.correctCount / state.answers.length) * 100);

  return {
    score: state.score,
    correctCount: state.correctCount,
    wrongCount: state.wrongCount,
    maxStreak: state.maxStreak,
    highestLevelReached,
    accuracyPercent,
  };
}

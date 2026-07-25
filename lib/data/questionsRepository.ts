import type { Question } from "@/types/question";
import { mockQuestions } from "@/lib/data/mockQuestions";

/**
 * Single data-access entry point for quiz questions. Callers must go
 * through this function rather than importing mockQuestions.ts directly,
 * so swapping the source for a real Supabase query later only requires
 * changing this function's implementation.
 */
export async function getQuestions(): Promise<Question[]> {
  return [...mockQuestions].sort((a, b) => {
    if (a.level !== b.level) {
      return LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level];
    }
    return a.orderIndex - b.orderIndex;
  });
}

const LEVEL_ORDER: Record<Question["level"], number> = {
  iniciante: 0,
  intermediario: 1,
  avancado: 2,
};

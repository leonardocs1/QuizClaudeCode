import type { Question } from "@/types/question";
import { supabase } from "@/lib/data/supabaseClient";

const LEVEL_ORDER: Record<Question["level"], number> = {
  iniciante: 0,
  intermediario: 1,
  avancado: 2,
};

interface QuestionRow {
  id: string;
  statement: string;
  is_true: boolean;
  level: Question["level"];
  category: string;
  explanation: string;
  order_index: number;
}

function toQuestion(row: QuestionRow): Question {
  return {
    id: row.id,
    statement: row.statement,
    isTrue: row.is_true,
    level: row.level,
    category: row.category,
    explanation: row.explanation,
    orderIndex: row.order_index,
  };
}

/**
 * Single data-access entry point for quiz questions. Callers must go
 * through this function rather than querying Supabase directly, so the
 * data source can change again later without touching call sites.
 */
export async function getQuestions(): Promise<Question[]> {
  const { data, error } = await supabase
    .from("questions")
    .select("id, statement, is_true, level, category, explanation, order_index");

  if (error) {
    throw new Error(`Failed to fetch questions: ${error.message}`);
  }

  return (data ?? [])
    .map(toQuestion)
    .sort(
      (a, b) =>
        LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || a.orderIndex - b.orderIndex,
    );
}

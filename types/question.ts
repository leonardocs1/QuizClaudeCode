export type Level = "iniciante" | "intermediario" | "avancado";

export interface Question {
  id: string;
  statement: string;
  isTrue: boolean;
  level: Level;
  category: string;
  explanation: string;
  orderIndex: number;
}

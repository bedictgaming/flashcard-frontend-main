export type PageId = "dashboard" | "generate" | "create" | "flashcards" | "quiz" | "history" | "progress";
export type HistoryType = "generate" | "quiz" | "review";
export type Subject = "General" | "Biology" | "History" | "Mathematics" | "Language" | "Physics" | "Chemistry";
export type ResultLabel = "Good" | "Excellent" | "Needs Review";

export interface NavItem {
  id: PageId;
  label: string;
  icon: string;
}

export interface CardRow {
  term: string;
  def: string;
}

export interface FullSet {
  name: string;
  cards: number;
  reviewed: string;
  mastery: number;
  icon: string;
  category: Subject;
  color: string;
  mastered: number;
  cardItems: CardRow[];
}

export interface HistoryItem {
  action: string;
  time: string;
  type: HistoryType;
}

export interface QuizAttempt {
  set: string;
  subject: Subject;
  score: number;
  total: number;
  result: ResultLabel;
  date: string;
  duration: string;
  icon: string;
  color: string;
}

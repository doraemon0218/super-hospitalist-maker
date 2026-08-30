export type Category =
  | "hospitalist"
  | "intensivist"
  | "infectious"
  | "lab"
  | "management";

export const CATEGORY_LABELS: Record<Category, string> = {
  hospitalist: "ホスピタリスト",
  intensivist: "集中治療",
  infectious: "感染症",
  lab: "臨床検査",
  management: "病院経営",
};

export const CATEGORY_COLORS: Record<Category, string> = {
  hospitalist: "#3b82f6",
  intensivist: "#ef4444",
  infectious: "#10b981",
  lab: "#f59e0b",
  management: "#8b5cf6",
};

export const CATEGORY_ICONS: Record<Category, string> = {
  hospitalist: "🏥",
  intensivist: "🫁",
  infectious: "🦠",
  lab: "🔬",
  management: "📊",
};

export interface Reference {
  title: string;
  author?: string;
  /** webview.isho.jp（All Access）または公開ガイドラインのURL。store.isho.jpは使用しない */
  url?: string;
  chapter?: string;
  /** "allaccess" = 医書.jp All Access（施設認証で閲覧可）, "guideline" = 公開ガイドライン（無料） */
  source?: "allaccess" | "guideline";
}

export interface Question {
  id: string;
  category: Category;
  type: "single" | "multiple";
  difficulty: "easy" | "medium" | "hard";
  text: string;
  options: { id: string; text: string }[];
  correctIds: string[];
  explanation: string;
  keyPoints: string[];
  references: Reference[];
  /** Simulated answer distribution (option id → percentage) */
  distribution: Record<string, number>;
  addedDate: string;
  // Case-based branching (only present on case-linked questions)
  caseId?: string;
  caseTitle?: string;
  caseStep?: number;
  nextIfCorrect?: string;
  nextIfWrong?: string;
  isOutcome?: boolean;
  outcomeType?: "happy" | "bad";
  outcomeSummary?: string;
}

export interface UserAnswerRecord {
  questionId: string;
  answeredAt: string;
  selectedIds: string[];
  correct: boolean;
  markedUndigested: boolean;
}

export interface UserState {
  answers: Record<string, UserAnswerRecord[]>;
  undigested: Set<string>; // question IDs
  lastStudied: string | null;
  streak: number;
}

export interface StoredUserState {
  answers: Record<string, UserAnswerRecord[]>;
  undigested: string[];
  lastStudied: string | null;
  streak: number;
}

export interface DocumentProfile {
  id: string;
  title: string;
  description: string;
  content: string;
}

export type RoleType = "phu_huynh" | "hoc_sinh";

export type PersonalityType = "khó tính" | "cáu gắt" | "rụt rè" | "tò mò" | "kiêu kỳ";

export type DifficultyType = "dễ" | "khó";

export interface SessionConfig {
  role: RoleType;
  personality: PersonalityType;
  difficulty: DifficultyType;
  sessionLength: number; // e.g., 5 or 7 questions
  inquirerName: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export interface TurnEvaluation {
  question: string;
  answer: string;
  isAccurate: boolean;
  accuracyFeedback: string;
  persuasivenessFeedback: string;
  attitudeFeedback: string;
  sampleAnswer: string;
  handlingTip: string;
}

export interface EvaluationResult {
  overallScore: number;
  accuracyScore: number;
  persuasivenessScore: number;
  attitudeScore: number;
  overallFeedback: string;
  turns: TurnEvaluation[];
}

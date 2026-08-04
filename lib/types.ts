// Core data models for the Clinical Psychology interview trainer.

export type Category =
  | "psychopathology"
  | "assessment"
  | "therapy"
  | "research"
  | "statistics"
  | "ethics"
  | "developmental"
  | "personality"
  | "biological"
  | "social"
  | "clinical-skills"
  | "interview-hr"
  | "interview-academic";

export interface Card {
  id: string;
  category: Category;
  topic: string;
  question: string;
  /** Full model answer, shown after the user reveals / answers. */
  answer: string;
  /** Key phrases a strong answer should contain. Also used for self-scoring. */
  keyPoints?: string[];
  /** 1 = foundational, 2 = core, 3 = advanced. Used for adaptive difficulty. */
  difficulty: 1 | 2 | 3;
  /** Optional multiple-choice options. If present, the card is graded objectively. */
  choices?: string[];
  /** Index into `choices` of the correct option. */
  correctIndex?: number;
}

export const CATEGORY_META: Record<
  Category,
  { label: string; short: string; color: string; kind: "knowledge" | "interview" }
> = {
  psychopathology: { label: "Psychopathology & DSM-5-TR", short: "Psychopathology", color: "#ef4444", kind: "knowledge" },
  assessment: { label: "Assessment & Testing", short: "Assessment", color: "#f59e0b", kind: "knowledge" },
  therapy: { label: "Therapy & Interventions", short: "Therapy", color: "#10b981", kind: "knowledge" },
  research: { label: "Research Methods", short: "Research", color: "#3b82f6", kind: "knowledge" },
  statistics: { label: "Statistics", short: "Statistics", color: "#6366f1", kind: "knowledge" },
  ethics: { label: "Ethics & Professional Issues", short: "Ethics", color: "#8b5cf6", kind: "knowledge" },
  developmental: { label: "Developmental Psychology", short: "Developmental", color: "#ec4899", kind: "knowledge" },
  personality: { label: "Personality Theories", short: "Personality", color: "#14b8a6", kind: "knowledge" },
  biological: { label: "Biological Bases of Behavior", short: "Biological", color: "#f97316", kind: "knowledge" },
  social: { label: "Social Psychology", short: "Social", color: "#0ea5e9", kind: "knowledge" },
  "clinical-skills": { label: "Clinical Skills & Interviewing", short: "Clinical Skills", color: "#22c55e", kind: "knowledge" },
  "interview-hr": { label: "Interview · HR & Motivation", short: "HR Interview", color: "#a855f7", kind: "interview" },
  "interview-academic": { label: "Interview · Academic Discussion", short: "Academic Interview", color: "#d946ef", kind: "interview" },
};

export const CATEGORY_ORDER: Category[] = [
  "psychopathology",
  "assessment",
  "therapy",
  "clinical-skills",
  "research",
  "statistics",
  "ethics",
  "developmental",
  "personality",
  "biological",
  "social",
  "interview-hr",
  "interview-academic",
];

// ---- Progress tracking (persisted in localStorage) ----

export type Grade = "again" | "hard" | "good" | "easy";

export interface CardProgress {
  id: string;
  /** Leitner box 0..5. Higher = better known, longer interval. */
  box: number;
  /** Timestamp (ms) when this card is next due. */
  dueAt: number;
  correct: number;
  wrong: number;
  /** Consecutive correct streak. */
  streak: number;
  /** Last time the card was reviewed. */
  lastSeen: number;
  /** Number of times a known card was later forgotten (a "leech"). */
  lapses: number;
}

export interface SessionLog {
  date: string; // YYYY-MM-DD
  reviewed: number;
  correct: number;
}

export interface StudyState {
  version: number;
  progress: Record<string, CardProgress>;
  history: SessionLog[];
  totalReviewed: number;
  totalCorrect: number;
  createdAt: number;
  lastActive: number;
}

export type Grade = 4 | 5 | 6;

export type SubjectId = "chinese" | "math" | "english";

export type ExerciseType = "choice" | "fill" | "judge";

/** 重点 / 难点 */
export type FocusKind = "key" | "hard";

/** 家长标记或练习推断出的掌握程度 */
export type MasteryLevel = "unknown" | "learning" | "fragile" | "mastered";

export interface FocusPoint {
  id: string;
  kind: FocusKind;
  title: string;
  /** 为什么重要 / 难在哪里 */
  why: string;
  /** 怎样算掌握、家长怎么带 */
  how: string;
  commonMistakes?: string[];
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  options?: string[];
  answer: string | boolean;
  explanation: string;
  /** 关联的重难点，用于练习回写掌握度 */
  relatedPointIds?: string[];
}

export interface Lesson {
  id: string;
  grade: Grade;
  subject: SubjectId;
  unit: string;
  title: string;
  textbook: string;
  estimatedMinutes: number;
  knowledge: {
    summary: string;
    points: string[];
    parentTips: string[];
  };
  /** 本课最该拿下的重点、难点 */
  focusPoints: FocusPoint[];
  exercises: Exercise[];
}

/** 课时源数据：重难点可在 focus-map 中统一配置 */
export type LessonSeed = Omit<Lesson, "focusPoints" | "exercises"> & {
  focusPoints?: FocusPoint[];
  exercises: Omit<Exercise, "relatedPointIds">[];
};

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  textbook: string;
  short: string;
  accent: string;
}

export const MASTERY_LABELS: Record<MasteryLevel, string> = {
  unknown: "未评估",
  learning: "学习中",
  fragile: "易错待巩固",
  mastered: "已掌握",
};

export const FOCUS_KIND_LABELS: Record<FocusKind, string> = {
  key: "重点",
  hard: "难点",
};

import type { Grade, SubjectId, SubjectMeta } from "./types";

export const GRADES: Grade[] = [4, 5, 6];

export const GRADE_LABELS: Record<Grade, string> = {
  4: "四年级",
  5: "五年级",
  6: "六年级",
};

/** 当前先只开放数学重难点 */
export const ACTIVE_SUBJECTS: SubjectId[] = ["math"];

export const SUBJECTS: SubjectMeta[] = [
  {
    id: "math",
    name: "数学",
    textbook: "人教版",
    short: "加法/乘法等数量关系模型 · 易混辨析",
    accent: "var(--accent-math)",
  },
  {
    id: "chinese",
    name: "语文",
    textbook: "人教版",
    short: "重难点精讲 · 阅读方法 · 家长问法",
    accent: "var(--accent-chinese)",
  },
  {
    id: "english",
    name: "英语",
    textbook: "湘少版",
    short: "核心句型 · 易错语法 · 听说检测",
    accent: "var(--accent-english)",
  },
];

export function getActiveSubjects(): SubjectMeta[] {
  return SUBJECTS.filter((item) => ACTIVE_SUBJECTS.includes(item.id));
}

export function getSubject(id: SubjectId): SubjectMeta {
  const subject = SUBJECTS.find((item) => item.id === id);
  if (!subject) throw new Error(`Unknown subject: ${id}`);
  return subject;
}

export function isGrade(value: string): value is `${Grade}` {
  return GRADES.map(String).includes(value);
}

export function isSubjectId(value: string): value is SubjectId {
  return SUBJECTS.some((item) => item.id === value);
}

export function isActiveSubject(value: string): value is SubjectId {
  return ACTIVE_SUBJECTS.includes(value as SubjectId);
}

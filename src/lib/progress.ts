"use client";

import type { Grade, MasteryLevel } from "@/data/types";

const STORAGE_KEY = "xiangxue-progress-v2";

export interface ExerciseResult {
  correct: number;
  total: number;
  at: string;
}

export interface PointMasteryRecord {
  level: MasteryLevel;
  updatedAt: string;
  source: "manual" | "practice";
  practiceCorrect: number;
  practiceTotal: number;
}

export interface ProgressState {
  selectedGrade: Grade | null;
  completedLessons: string[];
  checkIns: Record<string, string[]>;
  exerciseResults: Record<string, ExerciseResult>;
  pointMastery: Record<string, PointMasteryRecord>;
}

const EMPTY: ProgressState = {
  selectedGrade: null,
  completedLessons: [],
  checkIns: {},
  exerciseResults: {},
  pointMastery: {},
};

function canUseStorage() {
  return typeof window !== "undefined" && !!window.localStorage;
}

function emptyState(): ProgressState {
  return {
    selectedGrade: null,
    completedLessons: [],
    checkIns: {},
    exerciseResults: {},
    pointMastery: {},
  };
}

export function loadProgress(): ProgressState {
  if (!canUseStorage()) return emptyState();
  try {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY);
    const raw = rawV2 ?? window.localStorage.getItem("xiangxue-progress-v1");
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      selectedGrade: parsed.selectedGrade ?? null,
      completedLessons: parsed.completedLessons ?? [],
      checkIns: parsed.checkIns ?? {},
      exerciseResults: parsed.exerciseResults ?? {},
      pointMastery: parsed.pointMastery ?? {},
    };
  } catch {
    return emptyState();
  }
}

export function saveProgress(state: ProgressState) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function markLessonComplete(lessonId: string) {
  const state = loadProgress();
  if (!state.completedLessons.includes(lessonId)) {
    state.completedLessons = [...state.completedLessons, lessonId];
  }
  const key = todayKey();
  const today = new Set(state.checkIns[key] ?? []);
  today.add(lessonId);
  state.checkIns = { ...state.checkIns, [key]: Array.from(today) };
  saveProgress(state);
  return state;
}

export function setPointMastery(pointId: string, level: MasteryLevel) {
  const state = loadProgress();
  const prev = state.pointMastery[pointId];
  state.pointMastery = {
    ...state.pointMastery,
    [pointId]: {
      level,
      updatedAt: new Date().toISOString(),
      source: "manual",
      practiceCorrect: prev?.practiceCorrect ?? 0,
      practiceTotal: prev?.practiceTotal ?? 0,
    },
  };
  saveProgress(state);
  return state;
}

function levelFromPractice(correct: number, total: number): MasteryLevel {
  if (total <= 0) return "unknown";
  const ratio = correct / total;
  if (ratio >= 1) return "mastered";
  if (ratio >= 0.5) return "learning";
  return "fragile";
}

/** 练习结果回写关联重难点掌握度 */
export function applyPracticeToPoints(
  pointResults: { pointId: string; correct: boolean }[],
) {
  const state = loadProgress();
  const nextMastery = { ...state.pointMastery };

  const grouped = new Map<string, { correct: number; total: number }>();
  for (const item of pointResults) {
    const current = grouped.get(item.pointId) ?? { correct: 0, total: 0 };
    current.total += 1;
    if (item.correct) current.correct += 1;
    grouped.set(item.pointId, current);
  }

  for (const [pointId, result] of grouped) {
    const prev = nextMastery[pointId];
    const practiceCorrect = (prev?.practiceCorrect ?? 0) + result.correct;
    const practiceTotal = (prev?.practiceTotal ?? 0) + result.total;
    const inferred = levelFromPractice(result.correct, result.total);

    // 手动已掌握时，若本次全对保持；若出错则降为 fragile
    let level: MasteryLevel = inferred;
    if (prev?.source === "manual" && prev.level === "mastered") {
      level = result.correct === result.total ? "mastered" : "fragile";
    }

    nextMastery[pointId] = {
      level,
      updatedAt: new Date().toISOString(),
      source: "practice",
      practiceCorrect,
      practiceTotal,
    };
  }

  state.pointMastery = nextMastery;
  saveProgress(state);
  return state;
}

export function saveExerciseResult(
  lessonId: string,
  correct: number,
  total: number,
  pointResults: { pointId: string; correct: boolean }[] = [],
) {
  const state = loadProgress();
  state.exerciseResults = {
    ...state.exerciseResults,
    [lessonId]: { correct, total, at: new Date().toISOString() },
  };
  saveProgress(state);
  if (pointResults.length > 0) {
    return applyPracticeToPoints(pointResults);
  }
  return state;
}

export function setSelectedGrade(grade: Grade) {
  const state = loadProgress();
  state.selectedGrade = grade;
  saveProgress(state);
  return state;
}

export function getStreak(checkIns: Record<string, string[]>) {
  let streak = 0;
  const cursor = new Date();
  for (;;) {
    const key = todayKey(cursor);
    const count = checkIns[key]?.length ?? 0;
    if (count <= 0) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function recentCheckInDays(
  checkIns: Record<string, string[]>,
  days = 14,
) {
  const result: { date: string; count: number }[] = [];
  const cursor = new Date();
  for (let i = 0; i < days; i += 1) {
    const key = todayKey(cursor);
    result.unshift({ date: key, count: checkIns[key]?.length ?? 0 });
    cursor.setDate(cursor.getDate() - 1);
  }
  return result;
}

export function getMasteryLevel(
  state: ProgressState,
  pointId: string,
): MasteryLevel {
  return state.pointMastery[pointId]?.level ?? "unknown";
}

export function countMastery(state: ProgressState, pointIds: string[]) {
  const counts = {
    unknown: 0,
    learning: 0,
    fragile: 0,
    mastered: 0,
  };
  for (const id of pointIds) {
    counts[getMasteryLevel(state, id)] += 1;
  }
  return counts;
}

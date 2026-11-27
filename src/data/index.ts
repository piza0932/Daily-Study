import {
  ACTIVE_SUBJECTS,
  GRADES,
  getActiveSubjects,
  isActiveSubject,
  isGrade,
  isSubjectId,
} from "./catalog";
import { EXERCISE_FOCUS, FOCUS_BY_LESSON } from "./focus-map";
import { mathModelLessons } from "./lessons/math-models";
import type { Grade, Lesson, LessonSeed, SubjectId } from "./types";

export * from "./catalog";
export * from "./types";

function enrichLesson(seed: LessonSeed): Lesson {
  const focusPoints = seed.focusPoints ?? FOCUS_BY_LESSON[seed.id] ?? [];
  if (focusPoints.length === 0) {
    throw new Error(`Missing focus points for lesson: ${seed.id}`);
  }

  return {
    ...seed,
    focusPoints,
    exercises: seed.exercises.map((exercise) => ({
      ...exercise,
      relatedPointIds:
        exercise.id in EXERCISE_FOCUS ? EXERCISE_FOCUS[exercise.id] : [],
    })),
  };
}

/** 当前内容：数学数量关系模型 */
export const ALL_LESSONS: Lesson[] = mathModelLessons
  .filter((lesson) => ACTIVE_SUBJECTS.includes(lesson.subject))
  .map(enrichLesson);

export function getLessonsByGrade(grade: Grade): Lesson[] {
  return ALL_LESSONS.filter((lesson) => lesson.grade === grade);
}

export function getLessonsByGradeSubject(
  grade: Grade,
  subject: SubjectId,
): Lesson[] {
  return ALL_LESSONS.filter(
    (lesson) => lesson.grade === grade && lesson.subject === subject,
  );
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export function getFocusPointById(pointId: string) {
  for (const lesson of ALL_LESSONS) {
    const point = lesson.focusPoints.find((item) => item.id === pointId);
    if (point) {
      return { lesson, point };
    }
  }
  return undefined;
}

export function getAllFocusPoints() {
  return ALL_LESSONS.flatMap((lesson) =>
    lesson.focusPoints.map((point) => ({ lesson, point })),
  );
}

export function getTodayLessons(grade: Grade): Lesson[] {
  const pool = getLessonsByGrade(grade);
  if (pool.length === 0) return [];
  const dayIndex = Math.floor(Date.now() / 86_400_000);
  // 每天推 2 课：一节基础模型 + 一节辨析/进阶（若有）
  const first = pool[dayIndex % pool.length];
  const second = pool[(dayIndex + 1) % pool.length];
  return first.id === second.id ? [first] : [first, second];
}

export function parseGrade(value: string): Grade | null {
  if (!isGrade(value)) return null;
  return Number(value) as Grade;
}

export function parseSubject(value: string): SubjectId | null {
  if (!isSubjectId(value)) return null;
  return value;
}

export function getAllGradeSubjectParams() {
  return GRADES.flatMap((grade) =>
    getActiveSubjects().map((subject) => ({
      grade: String(grade),
      subject: subject.id,
    })),
  );
}

export function getAllLessonParams() {
  return ALL_LESSONS.map((lesson) => ({
    grade: String(lesson.grade),
    subject: lesson.subject,
    lessonId: lesson.id,
  }));
}

export function assertActiveSubject(subject: string): SubjectId | null {
  if (!isActiveSubject(subject)) return null;
  return subject;
}

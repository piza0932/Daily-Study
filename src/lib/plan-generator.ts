import { FOCUS_KIND_LABELS, GRADE_LABELS } from "@/data";
import type { Exercise, FocusKind, FocusPoint, Lesson } from "@/data";

/** 一个可选题的知识点条目：所属课时 + 知识点本身 */
export interface PointEntry {
  lesson: Lesson;
  point: FocusPoint;
}

export interface GeneratedQuestion {
  id: string;
  type: Exercise["type"];
  prompt: string;
  options?: string[];
  answerText: string;
  explanation: string;
}

export interface PlanStep {
  stage: string;
  lines: string[];
}

export interface PlanSection {
  pointId: string;
  pointTitle: string;
  kind: FocusKind;
  kindLabel: string;
  gradeLabel: string;
  lessonTitle: string;
  unit: string;
  objectives: string[];
  keyPoints: string[];
  hardPoints: string[];
  analysis: string[];
  process: PlanStep[];
  parentTips: string[];
}

export interface GeneratedDoc {
  title: string;
  gradeLabels: string[];
  sections: PlanSection[];
  questions: GeneratedQuestion[];
  generatedAt?: string;
}

function toAnswerText(exercise: Exercise): string {
  if (typeof exercise.answer === "boolean") {
    return exercise.answer ? "正确" : "错误";
  }
  return exercise.answer;
}

function toQuestion(exercise: Exercise): GeneratedQuestion {
  return {
    id: exercise.id,
    type: exercise.type,
    prompt: exercise.prompt,
    options: exercise.options,
    answerText: toAnswerText(exercise),
    explanation: exercise.explanation,
  };
}

/** 优先取与该知识点关联的题，其次回退到整课题目 */
function relatedExercises(lesson: Lesson, point: FocusPoint): Exercise[] {
  const linked = lesson.exercises.filter((exercise) =>
    (exercise.relatedPointIds ?? []).includes(point.id),
  );
  return linked.length > 0 ? linked : lesson.exercises;
}

function buildSection(lesson: Lesson, point: FocusPoint): PlanSection {
  const keyPoints = lesson.focusPoints
    .filter((item) => item.kind === "key")
    .map((item) => item.title);
  const hardPoints = lesson.focusPoints
    .filter((item) => item.kind === "hard")
    .map((item) => item.title);

  if (point.kind === "key" && !keyPoints.includes(point.title)) {
    keyPoints.unshift(point.title);
  }
  if (point.kind === "hard" && !hardPoints.includes(point.title)) {
    hardPoints.unshift(point.title);
  }

  const sample = relatedExercises(lesson, point)[0];

  const analysis = [point.why];
  for (const mistake of point.commonMistakes ?? []) {
    analysis.push(`常见易错：${mistake}`);
  }

  const process: PlanStep[] = [
    {
      stage: "情境导入",
      lines: [lesson.knowledge.summary],
    },
    {
      stage: "探究新知",
      lines: [point.how, ...lesson.knowledge.points.slice(0, 3)],
    },
    {
      stage: "例题精讲",
      lines: sample
        ? [`题目：${sample.prompt}`, `解析：${sample.explanation}`]
        : ["结合生活情境举 1~2 个例子，先说数量关系式，再列式计算。"],
    },
    {
      stage: "易错辨析",
      lines:
        point.commonMistakes && point.commonMistakes.length > 0
          ? point.commonMistakes.map((item) => `辨析：${item}`)
          : ["对比正例与反例，说明为什么这样做、为什么不那样做。"],
    },
    {
      stage: "课堂小结",
      lines: [
        `一句话总结：${point.title}。`,
        "请学生用自己的话复述数量关系式，并自编一道同模型应用题。",
      ],
    },
  ];

  return {
    pointId: point.id,
    pointTitle: point.title,
    kind: point.kind,
    kindLabel: FOCUS_KIND_LABELS[point.kind],
    gradeLabel: GRADE_LABELS[lesson.grade],
    lessonTitle: lesson.title,
    unit: lesson.unit,
    objectives: [
      `能用自己的话说清「${point.title}」的数量关系。`,
      "能在应用题情境中识别并使用对应的运算模型。",
      "能避开常见易错点，独立完成相关变式题。",
    ],
    keyPoints,
    hardPoints,
    analysis,
    process,
    parentTips: lesson.knowledge.parentTips,
  };
}

function collectQuestions(selected: PointEntry[]): GeneratedQuestion[] {
  const seen = new Set<string>();
  const result: GeneratedQuestion[] = [];

  const push = (exercise: Exercise) => {
    if (seen.has(exercise.id)) return;
    seen.add(exercise.id);
    result.push(toQuestion(exercise));
  };

  for (const { lesson, point } of selected) {
    for (const exercise of relatedExercises(lesson, point)) {
      push(exercise);
    }
  }

  if (result.length < 6) {
    for (const { lesson } of selected) {
      for (const exercise of lesson.exercises) {
        if (result.length >= 8) break;
        push(exercise);
      }
    }
  }

  return result.slice(0, 12);
}

/**
 * 根据选中的知识点，确定性地生成教案与配套练习。
 * 数据来自已整理的重难点、讲解要点、易错点与题库，无需联网。
 */
export function generatePlan(selected: PointEntry[]): GeneratedDoc {
  const sections = selected.map(({ lesson, point }) =>
    buildSection(lesson, point),
  );
  const questions = collectQuestions(selected);
  const gradeLabels = Array.from(
    new Set(selected.map(({ lesson }) => GRADE_LABELS[lesson.grade])),
  );

  const title =
    selected.length === 1
      ? `${selected[0].point.title} · 教案与练习`
      : `${gradeLabels.join("、")}多知识点教案（${selected.length} 个）`;

  return {
    title,
    gradeLabels,
    sections,
    questions,
  };
}

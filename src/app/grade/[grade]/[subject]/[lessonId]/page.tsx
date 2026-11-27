import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckInBar } from "@/components/CheckInBar";
import { ExerciseQuiz } from "@/components/ExerciseQuiz";
import { FocusPointsPanel } from "@/components/FocusPointsPanel";
import {
  FOCUS_KIND_LABELS,
  GRADE_LABELS,
  assertActiveSubject,
  getAllLessonParams,
  getLessonById,
  getSubject,
  parseGrade,
  parseSubject,
} from "@/data";

export function generateStaticParams() {
  return getAllLessonParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/grade/[grade]/[subject]/[lessonId]">): Promise<Metadata> {
  const { lessonId } = await params;
  const lesson = getLessonById(lessonId);
  if (!lesson) return { title: "课时" };
  return { title: lesson.title };
}

export default async function LessonPage({
  params,
}: PageProps<"/grade/[grade]/[subject]/[lessonId]">) {
  const {
    grade: gradeParam,
    subject: subjectParam,
    lessonId,
  } = await params;
  const grade = parseGrade(gradeParam);
  const subjectId = parseSubject(subjectParam);
  const lesson = getLessonById(lessonId);

  if (
    !grade ||
    !subjectId ||
    !assertActiveSubject(subjectId) ||
    !lesson ||
    lesson.grade !== grade ||
    lesson.subject !== subjectId
  ) {
    notFound();
  }

  const subject = getSubject(subjectId);
  const hardCount = lesson.focusPoints.filter((p) => p.kind === "hard").length;
  const keyCount = lesson.focusPoints.filter((p) => p.kind === "key").length;

  return (
    <div className="shell page-block">
      <div className="page-hero">
        <nav className="breadcrumb" aria-label="面包屑">
          <Link href="/">首页</Link>
          <span>/</span>
          <Link href={`/grade/${grade}/math`}>{GRADE_LABELS[grade]}数学</Link>
          <span>/</span>
          <Link href={`/grade/${grade}/math`}>数量关系模型</Link>
          <span>/</span>
          <span>{lesson.unit}</span>
        </nav>
        <p className="eyebrow">
          {lesson.textbook} · 约 {lesson.estimatedMinutes} 分钟 · {keyCount} 个重点 ·{" "}
          {hardCount} 个难点
        </p>
        <h1 className="page-title">{lesson.title}</h1>
        <p>{lesson.knowledge.summary}</p>
        <div className="hero-tags lesson-focus-tags">
          {lesson.focusPoints.map((point) => (
            <span key={point.id} className={`tag-${point.kind}`}>
              {FOCUS_KIND_LABELS[point.kind]} · {point.title}
            </span>
          ))}
        </div>
      </div>

      <div className="lesson-layout">
        <FocusPointsPanel points={lesson.focusPoints} />

        <section className="panel">
          <div className="panel-head">
            <h2>知识点讲解</h2>
            <p>围绕上面的重难点展开，先建立完整认知再练习验证。</p>
          </div>
          <ol className="knowledge-points">
            {lesson.knowledge.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ol>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>家长辅导提示</h2>
            <p>把时间花在重难点突破上，少做无效重复。</p>
          </div>
          <ul className="parent-tips">
            {lesson.knowledge.parentTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <ExerciseQuiz lessonId={lesson.id} exercises={lesson.exercises} />
        <CheckInBar lessonId={lesson.id} title={lesson.title} />
      </div>
    </div>
  );
}

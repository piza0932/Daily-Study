import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  GRADE_LABELS,
  assertActiveSubject,
  getAllGradeSubjectParams,
  getLessonsByGradeSubject,
  getSubject,
  parseGrade,
  parseSubject,
} from "@/data";

export function generateStaticParams() {
  return getAllGradeSubjectParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/grade/[grade]/[subject]">): Promise<Metadata> {
  const { grade: gradeParam, subject: subjectParam } = await params;
  const grade = parseGrade(gradeParam);
  const subjectId = parseSubject(subjectParam);
  if (!grade || !subjectId) return { title: "学科" };
  return {
    title: `${GRADE_LABELS[grade]}${getSubject(subjectId).name}`,
  };
}

export default async function SubjectPage({
  params,
}: PageProps<"/grade/[grade]/[subject]">) {
  const { grade: gradeParam, subject: subjectParam } = await params;
  const grade = parseGrade(gradeParam);
  const subjectId = parseSubject(subjectParam);
  if (!grade || !subjectId || !assertActiveSubject(subjectId)) notFound();

  const subject = getSubject(subjectId);
  const lessons = getLessonsByGradeSubject(grade, subjectId);

  return (
    <div className="shell page-block">
      <div className="page-hero">
        <nav className="breadcrumb" aria-label="面包屑">
          <Link href="/">首页</Link>
          <span>/</span>
          <Link href={`/grade/${grade}/math`}>{GRADE_LABELS[grade]}数学</Link>
          <span>/</span>
          <span>数量关系模型</span>
        </nav>
        <p className="eyebrow">{subject.textbook} · 应用题模型</p>
        <h1 className="page-title">
          {GRADE_LABELS[grade]} · 数学模型
        </h1>
        <p>
          专攻加法、减法、乘法、除法模型及易混辨析。先理解“什么时候用什么运算”。
        </p>
      </div>

      <div className="lesson-grid">
        {lessons.map((lesson) => (
          <Link
            key={lesson.id}
            href={`/grade/${grade}/${subjectId}/${lesson.id}`}
            className="lesson-card"
          >
            <p className="meta-row">
              <span>{lesson.unit}</span>
              <span>约 {lesson.estimatedMinutes} 分钟</span>
            </p>
            <h3>{lesson.title}</h3>
            <p>{lesson.knowledge.summary}</p>
            <ul className="today-focus">
              {lesson.focusPoints.map((point) => (
                <li key={point.id}>
                  <span className={`focus-kind kind-${point.kind}`}>
                    {point.kind === "key" ? "重点" : "难点"}
                  </span>
                  {point.title}
                </li>
              ))}
            </ul>
            <span className="text-link">突破重难点</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

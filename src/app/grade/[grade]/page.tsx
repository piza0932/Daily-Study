import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { GRADES, GRADE_LABELS, parseGrade } from "@/data";

export function generateStaticParams() {
  return GRADES.map((grade) => ({ grade: String(grade) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/grade/[grade]">): Promise<Metadata> {
  const { grade: gradeParam } = await params;
  const grade = parseGrade(gradeParam);
  if (!grade) return { title: "年级" };
  return { title: `${GRADE_LABELS[grade]}数学模型` };
}

export default async function GradePage({
  params,
}: PageProps<"/grade/[grade]">) {
  const { grade: gradeParam } = await params;
  const grade = parseGrade(gradeParam);
  if (!grade) notFound();
  redirect(`/grade/${grade}/math`);
}

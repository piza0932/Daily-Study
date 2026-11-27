"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GRADE_LABELS, getTodayLessons } from "@/data";
import type { Grade, Lesson } from "@/data/types";
import { loadProgress, setSelectedGrade } from "@/lib/progress";
import { GradeSelector } from "./GradeSelector";
import { WeakFocusBoard } from "./WeakFocusBoard";

export function HomeToday() {
  const [grade, setGrade] = useState<Grade>(4);
  const [lessons, setLessons] = useState<Lesson[]>([]);

  useEffect(() => {
    const saved = loadProgress().selectedGrade ?? 4;
    setGrade(saved);
    setLessons(getTodayLessons(saved));
  }, []);

  function onPick(next: Grade) {
    setSelectedGrade(next);
    setGrade(next);
    setLessons(getTodayLessons(next));
  }

  return (
    <section className="home-today">
      <WeakFocusBoard grade={grade} />

      <div className="section-head" style={{ marginTop: "1.5rem" }}>
        <div>
          <p className="eyebrow">今日数学安排</p>
          <h2>围绕加减乘除模型，突破易混点</h2>
        </div>
        <div className="grade-selector inline">
          {([4, 5, 6] as Grade[]).map((item) => (
            <button
              key={item}
              type="button"
              className={`grade-chip ${grade === item ? "is-active" : ""}`}
              onClick={() => onPick(item)}
            >
              <span className="grade-chip-num">{item}</span>
              <span className="grade-chip-label">{GRADE_LABELS[item]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="today-grid math-today-grid">
        {lessons.map((lesson) => (
          <article key={lesson.id} className="today-card math-card">
            <p className="today-subject">
              数学
              <span>{lesson.unit}</span>
            </p>
            <h3>{lesson.title}</h3>
            <p className="today-meta">约 {lesson.estimatedMinutes} 分钟</p>
            <p className="today-summary">{lesson.knowledge.summary}</p>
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
            <Link
              className="text-link"
              href={`/grade/${lesson.grade}/math/${lesson.id}`}
            >
              弄懂这个模型
            </Link>
          </article>
        ))}
      </div>

      <div className="quick-entry">
        <p>按年级系统学习数学模型：</p>
        <GradeSelector />
        <div className="subject-pills">
          {([4, 5, 6] as Grade[]).map((item) => (
            <Link
              key={item}
              href={`/grade/${item}/math`}
              className="subject-pill"
              style={{ ["--pill-accent" as string]: "var(--accent-math)" }}
            >
              {GRADE_LABELS[item]}数学
              <span>人教版 · 模型</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

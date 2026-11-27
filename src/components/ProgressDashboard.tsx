"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ALL_LESSONS,
  FOCUS_KIND_LABELS,
  GRADE_LABELS,
  MASTERY_LABELS,
  getAllFocusPoints,
  getSubject,
} from "@/data";
import type { MasteryLevel } from "@/data/types";
import {
  countMastery,
  getMasteryLevel,
  getStreak,
  loadProgress,
  recentCheckInDays,
  type ProgressState,
} from "@/lib/progress";

const REVIEW_ORDER: MasteryLevel[] = ["fragile", "learning", "unknown"];

export function ProgressDashboard() {
  const [state, setState] = useState<ProgressState | null>(null);

  useEffect(() => {
    setState(loadProgress());
  }, []);

  const stats = useMemo(() => {
    if (!state) {
      return {
        masteryCounts: {
          unknown: 0,
          learning: 0,
          fragile: 0,
          mastered: 0,
        },
        totalPoints: 0,
        masteredRate: 0,
        streak: 0,
        days: [] as { date: string; count: number }[],
        weakPoints: [] as {
          id: string;
          title: string;
          kind: string;
          level: MasteryLevel;
          href: string;
          subjectName: string;
        }[],
        recentResults: [] as {
          id: string;
          title: string;
          href: string;
          correct: number;
          total: number;
        }[],
      };
    }

    const grade = state.selectedGrade;
    const focusItems = getAllFocusPoints().filter(({ lesson }) =>
      grade ? lesson.grade === grade : true,
    );
    const pointIds = focusItems.map(({ point }) => point.id);
    const masteryCounts = countMastery(state, pointIds);
    const totalPoints = pointIds.length;
    const masteredRate =
      totalPoints === 0
        ? 0
        : Math.round((masteryCounts.mastered / totalPoints) * 100);

    const weakPoints = focusItems
      .map(({ lesson, point }) => ({
        id: point.id,
        title: point.title,
        kind: point.kind,
        level: getMasteryLevel(state, point.id),
        href: `/grade/${lesson.grade}/${lesson.subject}/${lesson.id}`,
        subjectName: getSubject(lesson.subject).name,
      }))
      .filter((item) => REVIEW_ORDER.includes(item.level))
      .sort(
        (a, b) => REVIEW_ORDER.indexOf(a.level) - REVIEW_ORDER.indexOf(b.level),
      );

    const days = recentCheckInDays(state.checkIns, 14);
    const streak = getStreak(state.checkIns);
    const recentResults = Object.entries(state.exerciseResults)
      .map(([id, result]) => {
        const lesson = ALL_LESSONS.find((item) => item.id === id);
        if (!lesson) return null;
        return {
          id,
          title: lesson.title,
          href: `/grade/${lesson.grade}/${lesson.subject}/${lesson.id}`,
          correct: result.correct,
          total: result.total,
        };
      })
      .filter(Boolean)
      .slice(-6)
      .reverse() as {
      id: string;
      title: string;
      href: string;
      correct: number;
      total: number;
    }[];

    return {
      masteryCounts,
      totalPoints,
      masteredRate,
      streak,
      days,
      weakPoints,
      recentResults,
    };
  }, [state]);

  if (!state) {
    return <div className="panel">正在读取本地学习记录…</div>;
  }

  return (
    <div className="progress-layout">
      <section className="stat-grid mastery-stats">
        <article className="stat-card">
          <p className="stat-label">数学模型掌握率</p>
          <p className="stat-value">{stats.masteredRate}%</p>
          <p className="stat-sub">
            {stats.masteryCounts.mastered}/{stats.totalPoints} 已掌握
          </p>
        </article>
        <article className="stat-card">
          <p className="stat-label">易错待巩固</p>
          <p className="stat-value warn">{stats.masteryCounts.fragile}</p>
          <p className="stat-sub">优先复习这些点</p>
        </article>
        <article className="stat-card">
          <p className="stat-label">学习中 / 未评估</p>
          <p className="stat-value">
            {stats.masteryCounts.learning + stats.masteryCounts.unknown}
          </p>
          <p className="stat-sub">
            学习中 {stats.masteryCounts.learning} · 未评估{" "}
            {stats.masteryCounts.unknown}
          </p>
        </article>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>需要优先突破</h2>
          <p>
            {state.selectedGrade
              ? `按 ${GRADE_LABELS[state.selectedGrade]} 筛选。`
              : "未选年级时显示全部。"}
            先攻克加法/乘法等易混模型，打卡只是辅助习惯。
          </p>
        </div>
        {stats.weakPoints.length === 0 ? (
          <p className="empty-hint">
            太好了，当前没有待巩固重难点。可以去新课时继续推进。
          </p>
        ) : (
          <ul className="weak-list">
            {stats.weakPoints.map((item) => (
              <li key={item.id}>
                <Link href={item.href}>
                  <div>
                    <p className="weak-meta">
                      <span className={`focus-kind kind-${item.kind}`}>
                        {FOCUS_KIND_LABELS[item.kind as "key" | "hard"]}
                      </span>
                      <span className={`mastery-badge mastery-${item.level}`}>
                        {MASTERY_LABELS[item.level]}
                      </span>
                      <span>{item.subjectName}</span>
                    </p>
                    <strong>{item.title}</strong>
                  </div>
                  <span>去巩固</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>最近检测成绩</h2>
          <p>练习对错会回写对应重难点掌握度。</p>
        </div>
        {stats.recentResults.length === 0 ? (
          <p className="empty-hint">还没有提交过检测，先打开一课做重难点练习。</p>
        ) : (
          <ul className="result-list">
            {stats.recentResults.map((item) => (
              <li key={item.id}>
                <Link href={item.href}>
                  <strong>{item.title}</strong>
                  <span>
                    {item.correct}/{item.total}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel secondary-panel">
        <div className="panel-head">
          <h2>学习习惯（打卡）</h2>
          <p>连续打卡 {stats.streak} 天 · 辅助坚持，不替代掌握。</p>
        </div>
        <div className="heat-row" aria-label="打卡热力">
          {stats.days.map((day) => (
            <div key={day.date} className="heat-cell-wrap">
              <span
                className={`heat-cell level-${Math.min(day.count, 3)}`}
                title={`${day.date}：${day.count} 课`}
              />
              <span className="heat-date">{day.date.slice(5)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel secondary-panel">
        <div className="panel-head">
          <h2>已学课时</h2>
        </div>
        {state.completedLessons.length === 0 ? (
          <p className="empty-hint">完成打卡后，这里会出现学习清单。</p>
        ) : (
          <ul className="result-list">
            {state.completedLessons.map((id) => {
              const lesson = ALL_LESSONS.find((item) => item.id === id);
              if (!lesson) return null;
              const subject = getSubject(lesson.subject);
              return (
                <li key={id}>
                  <Link
                    href={`/grade/${lesson.grade}/${lesson.subject}/${lesson.id}`}
                  >
                    <strong>
                      {GRADE_LABELS[lesson.grade]} · {subject.name} ·{" "}
                      {lesson.title}
                    </strong>
                    <span>复习重难点</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

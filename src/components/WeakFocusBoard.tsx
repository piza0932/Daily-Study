"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  FOCUS_KIND_LABELS,
  GRADE_LABELS,
  MASTERY_LABELS,
  getAllFocusPoints,
  getSubject,
} from "@/data";
import type { Grade, MasteryLevel } from "@/data/types";
import {
  getMasteryLevel,
  loadProgress,
  type ProgressState,
} from "@/lib/progress";

interface WeakFocusBoardProps {
  grade: Grade;
}

const PRIORITY: MasteryLevel[] = ["fragile", "learning", "unknown"];

export function WeakFocusBoard({ grade }: WeakFocusBoardProps) {
  const [state, setState] = useState<ProgressState | null>(null);

  useEffect(() => {
    setState(loadProgress());
  }, []);

  const items = useMemo(() => {
    if (!state) return [];
    return getAllFocusPoints()
      .filter(({ lesson }) => lesson.grade === grade)
      .map(({ lesson, point }) => ({
        lesson,
        point,
        level: getMasteryLevel(state, point.id),
      }))
      .filter((item) => PRIORITY.includes(item.level))
      .sort(
        (a, b) => PRIORITY.indexOf(a.level) - PRIORITY.indexOf(b.level),
      )
      .slice(0, 6);
  }, [grade, state]);

  if (!state) {
    return (
      <section className="panel">
        <p className="empty-hint">正在读取重难点掌握情况…</p>
      </section>
    );
  }

  return (
    <section className="panel weak-focus-board">
      <div className="panel-head">
        <h2>待巩固的数学模型</h2>
        <p>
          {GRADE_LABELS[grade]}
          数学：优先看「易错待巩固」——尤其是加法/乘法分不清的点。
        </p>
      </div>

      {items.length === 0 ? (
        <p className="empty-hint">
          当前没有待巩固项。进入课时标记掌握度，或先做练习，系统会自动识别薄弱点。
        </p>
      ) : (
        <ul className="weak-list">
          {items.map(({ lesson, point, level }) => {
            const subject = getSubject(lesson.subject);
            return (
              <li key={point.id}>
                <Link
                  href={`/grade/${lesson.grade}/${lesson.subject}/${lesson.id}`}
                >
                  <div>
                    <p className="weak-meta">
                      <span className={`focus-kind kind-${point.kind}`}>
                        {FOCUS_KIND_LABELS[point.kind]}
                      </span>
                      <span className={`mastery-badge mastery-${level}`}>
                        {MASTERY_LABELS[level]}
                      </span>
                      <span>
                        {subject.name} · {lesson.unit}
                      </span>
                    </p>
                    <strong>{point.title}</strong>
                    <p>{point.why}</p>
                  </div>
                  <span className="text-link">去突破</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

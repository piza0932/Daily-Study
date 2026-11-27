"use client";

import { useEffect, useState } from "react";
import {
  FOCUS_KIND_LABELS,
  MASTERY_LABELS,
  type FocusPoint,
  type MasteryLevel,
} from "@/data/types";
import {
  getMasteryLevel,
  loadProgress,
  setPointMastery,
  type ProgressState,
} from "@/lib/progress";

const LEVEL_OPTIONS: MasteryLevel[] = [
  "learning",
  "fragile",
  "mastered",
];

interface FocusPointsPanelProps {
  points: FocusPoint[];
}

export function FocusPointsPanel({ points }: FocusPointsPanelProps) {
  const [state, setState] = useState<ProgressState | null>(null);

  useEffect(() => {
    setState(loadProgress());
  }, []);

  function update(pointId: string, level: MasteryLevel) {
    const next = setPointMastery(pointId, level);
    setState({ ...next });
  }

  return (
    <section className="panel focus-panel">
      <div className="panel-head">
        <h2>本课重难点</h2>
        <p>
          辅导主线：先拿下重点，再突破难点。可随时标记掌握程度，练习对错也会自动更新。
        </p>
      </div>

      <div className="focus-list">
        {points.map((point) => {
          const level = state
            ? getMasteryLevel(state, point.id)
            : ("unknown" as MasteryLevel);
          return (
            <article
              key={point.id}
              className={`focus-card kind-${point.kind} mastery-${level}`}
            >
              <div className="focus-card-top">
                <span className={`focus-kind kind-${point.kind}`}>
                  {FOCUS_KIND_LABELS[point.kind]}
                </span>
                <span className={`mastery-badge mastery-${level}`}>
                  {MASTERY_LABELS[level]}
                </span>
              </div>
              <h3>{point.title}</h3>
              <p className="focus-why">
                <strong>为何关键：</strong>
                {point.why}
              </p>
              <p className="focus-how">
                <strong>怎样掌握：</strong>
                {point.how}
              </p>
              {point.commonMistakes && point.commonMistakes.length > 0 && (
                <div className="focus-mistakes">
                  <strong>常见易错</strong>
                  <ul>
                    {point.commonMistakes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mastery-actions" role="group" aria-label="标记掌握度">
                {LEVEL_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`mastery-btn ${level === option ? "is-active" : ""}`}
                    onClick={() => update(point.id, option)}
                  >
                    {MASTERY_LABELS[option]}
                  </button>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

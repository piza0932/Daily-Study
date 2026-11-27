"use client";

import { useMemo, useState } from "react";
import type { Exercise } from "@/data/types";
import { saveExerciseResult } from "@/lib/progress";

interface ExerciseQuizProps {
  lessonId: string;
  exercises: Exercise[];
}

interface AnswerState {
  value: string;
  checked: boolean;
  correct: boolean;
}

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, "");
}

function isCorrect(exercise: Exercise, value: string) {
  if (exercise.type === "judge") {
    const boolValue = value === "true";
    return boolValue === exercise.answer;
  }
  return normalize(String(exercise.answer)) === normalize(value);
}

export function ExerciseQuiz({ lessonId, exercises }: ExerciseQuizProps) {
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    const checked = Object.values(answers).filter((item) => item.checked);
    const correct = checked.filter((item) => item.correct).length;
    return { correct, total: exercises.length, answered: checked.length };
  }, [answers, exercises.length]);

  function updateValue(id: string, value: string) {
    setAnswers((prev) => ({
      ...prev,
      [id]: {
        value,
        checked: false,
        correct: false,
      },
    }));
    setSubmitted(false);
  }

  function submitAll() {
    const next: Record<string, AnswerState> = {};
    let correctCount = 0;
    const pointResults: { pointId: string; correct: boolean }[] = [];

    for (const exercise of exercises) {
      const current = answers[exercise.id]?.value ?? "";
      const correct = current !== "" && isCorrect(exercise, current);
      if (correct) correctCount += 1;
      next[exercise.id] = {
        value: current,
        checked: true,
        correct,
      };
      for (const pointId of exercise.relatedPointIds ?? []) {
        pointResults.push({ pointId, correct });
      }
    }
    setAnswers(next);
    setSubmitted(true);
    saveExerciseResult(
      lessonId,
      correctCount,
      exercises.length,
      pointResults,
    );
  }

  return (
    <section className="panel exercise-panel">
      <div className="panel-head">
        <h2>检测重难点</h2>
        <p>
          练习用来验证是否真正掌握。提交后会按题目关联，自动更新对应重点/难点的掌握度。
        </p>
      </div>

      <ol className="exercise-list">
        {exercises.map((exercise, index) => {
          const state = answers[exercise.id];
          return (
            <li key={exercise.id} className="exercise-item">
              <div className="exercise-prompt">
                <span className="exercise-index">第 {index + 1} 题</span>
                <p>{exercise.prompt}</p>
              </div>

              {exercise.type === "choice" && (
                <div className="option-grid">
                  {exercise.options?.map((option) => {
                    const selected = state?.value === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        className={`option-btn ${selected ? "is-selected" : ""}`}
                        onClick={() => updateValue(exercise.id, option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              )}

              {exercise.type === "fill" && (
                <input
                  className="text-input"
                  value={state?.value ?? ""}
                  placeholder="在这里填写答案"
                  onChange={(event) =>
                    updateValue(exercise.id, event.target.value)
                  }
                />
              )}

              {exercise.type === "judge" && (
                <div className="option-grid compact">
                  {[
                    { label: "正确", value: "true" },
                    { label: "错误", value: "false" },
                  ].map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      className={`option-btn ${
                        state?.value === item.value ? "is-selected" : ""
                      }`}
                      onClick={() => updateValue(exercise.id, item.value)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}

              {state?.checked && (
                <div
                  className={`feedback ${state.correct ? "is-ok" : "is-bad"}`}
                >
                  <strong>{state.correct ? "回答正确" : "再想一想"}</strong>
                  <p>{exercise.explanation}</p>
                  {!state.correct && (
                    <p className="answer-key">
                      参考答案：
                      {typeof exercise.answer === "boolean"
                        ? exercise.answer
                          ? "正确"
                          : "错误"
                        : exercise.answer}
                    </p>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="exercise-actions">
        <button type="button" className="btn-primary" onClick={submitAll}>
          提交并查看解析
        </button>
        {submitted && (
          <p className="score-line">
            本次得分：{score.correct} / {score.total}
          </p>
        )}
      </div>
    </section>
  );
}

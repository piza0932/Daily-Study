"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FOCUS_KIND_LABELS,
  GRADES,
  GRADE_LABELS,
  getAllFocusPoints,
  type Grade,
} from "@/data";
import { generatePlan, type PointEntry } from "@/lib/plan-generator";

const ALL_ENTRIES: PointEntry[] = getAllFocusPoints();

const GRADE_FILTERS: (Grade | "all")[] = ["all", ...GRADES];

function isSelected(ids: string[], id: string) {
  return ids.includes(id);
}

export function KnowledgePointPicker() {
  const [gradeFilter, setGradeFilter] = useState<Grade | "all">("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  // 生成时间只在客户端挂载后确定，避免服务端渲染与客户端水合时日期字符串不一致。
  const [genTime, setGenTime] = useState<string | null>(null);

  useEffect(() => {
    setGenTime(
      new Date().toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
    );
  }, []);

  const visibleEntries = useMemo(() => {
    if (gradeFilter === "all") return ALL_ENTRIES;
    return ALL_ENTRIES.filter((entry) => entry.lesson.grade === gradeFilter);
  }, [gradeFilter]);

  const grouped = useMemo(() => {
    return GRADES.map((grade) => ({
      grade,
      entries: visibleEntries.filter((entry) => entry.lesson.grade === grade),
    })).filter((group) => group.entries.length > 0);
  }, [visibleEntries]);

  const selectedEntries = useMemo(
    () =>
      ALL_ENTRIES.filter((entry) => isSelected(selectedIds, entry.point.id)),
    [selectedIds],
  );

  const doc = useMemo(
    () => (selectedEntries.length > 0 ? generatePlan(selectedEntries) : null),
    [selectedEntries],
  );

  function toggle(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function selectAllVisible() {
    setSelectedIds((prev) => {
      const merged = new Set(prev);
      for (const entry of visibleEntries) merged.add(entry.point.id);
      return Array.from(merged);
    });
  }

  function clearSelection() {
    setSelectedIds([]);
  }

  function downloadPdf() {
    if (!doc) return;
    const previousTitle = document.title;
    const date = new Date().toISOString().slice(0, 10);
    document.title = `${doc.title}-${date}`;
    const restore = () => {
      document.title = previousTitle;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.print();
    window.setTimeout(restore, 1500);
  }

  return (
    <div className="kp-layout">
      <aside className="kp-side no-print" aria-label="知识点列表">
        <div className="kp-controls">
          <div className="kp-filters" role="tablist" aria-label="年级筛选">
            {GRADE_FILTERS.map((filter) => {
              const active = gradeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`kp-filter ${active ? "is-active" : ""}`}
                  onClick={() => setGradeFilter(filter)}
                >
                  {filter === "all" ? "全部" : GRADE_LABELS[filter]}
                </button>
              );
            })}
          </div>
          <div className="kp-actions">
            <button type="button" className="kp-link" onClick={selectAllVisible}>
              全选本页
            </button>
            <button
              type="button"
              className="kp-link"
              onClick={clearSelection}
              disabled={selectedIds.length === 0}
            >
              清空
            </button>
          </div>
          <p className="kp-count">
            共 {visibleEntries.length} 个知识点 · 已选{" "}
            <strong>{selectedIds.length}</strong> 个
          </p>
        </div>

        <div className="kp-list">
          {grouped.map((group) => (
            <div className="kp-group" key={group.grade}>
              <h3 className="kp-group-title">
                {GRADE_LABELS[group.grade]}
                <span>{group.entries.length}</span>
              </h3>
              {group.entries.map(({ lesson, point }) => {
                const selected = isSelected(selectedIds, point.id);
                return (
                  <button
                    key={point.id}
                    type="button"
                    className={`kp-card kind-${point.kind} ${
                      selected ? "is-selected" : ""
                    }`}
                    aria-pressed={selected}
                    onClick={() => toggle(point.id)}
                  >
                    <span className="kp-check" aria-hidden>
                      {selected ? "✓" : ""}
                    </span>
                    <span className="kp-card-body">
                      <span className={`focus-kind kind-${point.kind}`}>
                        {FOCUS_KIND_LABELS[point.kind]}
                      </span>
                      <strong className="kp-card-title">{point.title}</strong>
                      <span className="kp-card-lesson">{lesson.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>

      <section className="kp-preview" aria-label="教案与题目预览">
        <div className="kp-preview-bar no-print">
          <div>
            <h2>教案与题目</h2>
            <p>
              {doc
                ? `已根据 ${selectedEntries.length} 个知识点自动生成`
                : "在左侧勾选知识点，自动生成教案与配套练习"}
            </p>
          </div>
          <div className="kp-preview-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={clearSelection}
              disabled={!doc}
            >
              清空
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={downloadPdf}
              disabled={!doc}
            >
              下载 PDF
            </button>
          </div>
        </div>

        {doc ? (
          <article className="plan-sheet" id="plan-sheet">
            <header className="plan-header">
              <p className="plan-kicker">湘学日课 · 自动生成教案</p>
              <h1>{doc.title}</h1>
              <p className="plan-meta">
                {doc.gradeLabels.join("、")}
                {genTime ? ` · 生成于 ${genTime}` : ""}
              </p>
            </header>

            {doc.sections.map((section) => (
              <section className="plan-section" key={section.pointId}>
                <h2>
                  {section.pointTitle}
                  <span className={`focus-kind kind-${section.kind}`}>
                    {section.kindLabel}
                  </span>
                </h2>
                <p className="plan-sub">
                  {section.gradeLabel} · {section.lessonTitle} · {section.unit}
                </p>

                <div className="plan-block">
                  <h3>教学目标</h3>
                  <ul>
                    {section.objectives.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="plan-cols">
                  <div className="plan-block">
                    <h3>教学重点</h3>
                    <ul>
                      {section.keyPoints.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="plan-block">
                    <h3>教学难点</h3>
                    <ul>
                      {section.hardPoints.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="plan-block">
                  <h3>学情与易错分析</h3>
                  <ul>
                    {section.analysis.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="plan-block">
                  <h3>教学过程</h3>
                  {section.process.map((step) => (
                    <div className="plan-step" key={step.stage}>
                      <strong>{step.stage}</strong>
                      <ul>
                        {step.lines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="plan-block">
                  <h3>家长辅导建议</h3>
                  <ul>
                    {section.parentTips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}

            <section className="plan-section plan-questions">
              <h2>配套练习（{doc.questions.length} 题）</h2>
              <ol className="q-list">
                {doc.questions.map((question, index) => (
                  <li className="q-item" key={question.id}>
                    <p className="q-prompt">
                      {index + 1}. {question.prompt}
                    </p>
                    {question.options && question.options.length > 0 && (
                      <ul className="q-options">
                        {question.options.map((option) => (
                          <li key={option}>{option}</li>
                        ))}
                      </ul>
                    )}
                    <p className="q-answer">参考答案：{question.answerText}</p>
                    <p className="q-explain">解析：{question.explanation}</p>
                  </li>
                ))}
              </ol>
            </section>

            <footer className="plan-footer">
              湘学日课 · 内容为家长辅导示例讲解，非教材原文转载。
            </footer>
          </article>
        ) : (
          <div className="kp-empty no-print">
            <p className="kp-empty-title">还没有选择知识点</p>
            <p>
              在左侧列表勾选一个或多个知识点，这里会自动生成对应的教案与练习题，并支持导出
              PDF。
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

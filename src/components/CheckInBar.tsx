"use client";

import { useEffect, useState } from "react";
import {
  loadProgress,
  markLessonComplete,
  todayKey,
  type ProgressState,
} from "@/lib/progress";

interface CheckInBarProps {
  lessonId: string;
  title: string;
}

export function CheckInBar({ lessonId, title }: CheckInBarProps) {
  const [state, setState] = useState<ProgressState | null>(null);

  useEffect(() => {
    setState(loadProgress());
  }, []);

  const doneToday = !!state?.checkIns[todayKey()]?.includes(lessonId);
  const completed = !!state?.completedLessons.includes(lessonId);

  function handleCheckIn() {
    const next = markLessonComplete(lessonId);
    setState({ ...next });
  }

  return (
    <section className="panel checkin-panel">
      <div className="panel-head">
        <h2>完成记录（辅助）</h2>
        <p>
          建议先确认重难点已标记掌握，再打卡。打卡帮助坚持习惯，真正目标仍是掌握。
        </p>
      </div>
      <div className="checkin-row">
        <div>
          <p className="checkin-title">{title}</p>
          <p className="checkin-status">
            {doneToday
              ? "今日已打卡"
              : completed
                ? "此前已学过，可再次打卡复习"
                : "尚未打卡"}
          </p>
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={handleCheckIn}
          disabled={doneToday}
        >
          {doneToday ? "已完成" : "完成打卡"}
        </button>
      </div>
    </section>
  );
}

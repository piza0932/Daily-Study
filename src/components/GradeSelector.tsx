"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GRADES, GRADE_LABELS } from "@/data/catalog";
import type { Grade } from "@/data/types";
import { loadProgress, setSelectedGrade } from "@/lib/progress";

export function GradeSelector() {
  const [active, setActive] = useState<Grade | null>(null);

  useEffect(() => {
    setActive(loadProgress().selectedGrade);
  }, []);

  function choose(grade: Grade) {
    setSelectedGrade(grade);
    setActive(grade);
  }

  return (
    <div className="grade-selector">
      {GRADES.map((grade) => {
        const selected = active === grade;
        return (
          <Link
            key={grade}
            href={`/grade/${grade}/math`}
            className={`grade-chip ${selected ? "is-active" : ""}`}
            onClick={() => choose(grade)}
          >
            <span className="grade-chip-num">{grade}</span>
            <span className="grade-chip-label">{GRADE_LABELS[grade]}</span>
          </Link>
        );
      })}
    </div>
  );
}

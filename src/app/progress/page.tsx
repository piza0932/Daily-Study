import type { Metadata } from "next";
import { Suspense } from "react";
import { ProgressDashboard } from "@/components/ProgressDashboard";

export const metadata: Metadata = {
  title: "重难点掌握度",
};

export default function ProgressPage() {
  return (
    <div className="shell page-block">
      <div className="page-hero">
        <p className="eyebrow">Mastery</p>
        <h1 className="page-title">数学模型掌握度</h1>
        <p>
          跟踪加法/乘法等模型是否真正理解；打卡仅作习惯参考。数据保存在本机浏览器。
        </p>
      </div>
      <Suspense fallback={<div className="panel">正在读取学习记录…</div>}>
        <ProgressDashboard />
      </Suspense>
    </div>
  );
}

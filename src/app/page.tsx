import Link from "next/link";
import { Suspense } from "react";
import { HomeToday } from "@/components/HomeToday";
import { ModelGuide } from "@/components/ModelGuide";

export default function HomePage() {
  return (
    <div className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Math Models First</p>
          <h1>湘学日课</h1>
          <p>
            先只做数学。核心解决：孩子对
            <strong>加法模型、乘法模型</strong>
            等数量关系不理解，导致应用题加减乘除用错。
          </p>
          <div className="hero-cta">
            <Link href="#models" className="btn-primary">
              从四大模型开始
            </Link>
            <Link href="/progress" className="btn-ghost">
              查看掌握度
            </Link>
          </div>
        </div>
        <aside className="hero-visual" aria-label="辅导主线">
          <div className="hero-visual-inner">
            <h2>不是算得慢，是模型没分清</h2>
            <p>
              先判断“合起来 / 几个几 / 还剩多少 / 平均分”，再列式。掌握度跟着模型走。
            </p>
            <div className="hero-tags">
              <span>加法模型</span>
              <span>减法模型</span>
              <span>乘法模型</span>
              <span>除法模型</span>
            </div>
          </div>
        </aside>
      </section>

      <div id="models" className="page-block">
        <ModelGuide />
      </div>

      <div id="today">
        <Suspense fallback={<div className="panel">正在准备今日安排…</div>}>
          <HomeToday />
        </Suspense>
      </div>
    </div>
  );
}

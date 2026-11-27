import Link from "next/link";

const MODELS = [
  {
    name: "加法模型",
    formula: "部分 + 部分 = 总数",
    tip: "不同部分合起来",
    href: "/grade/4/math/g4-math-add-model",
  },
  {
    name: "减法模型",
    formula: "去掉 / 比较求差",
    tip: "还剩多少或多多少",
    href: "/grade/4/math/g4-math-sub-model",
  },
  {
    name: "乘法模型",
    formula: "每份数 × 份数 = 总数",
    tip: "几个同样多的几",
    href: "/grade/4/math/g4-math-mul-model",
  },
  {
    name: "除法模型",
    formula: "平均分 / 包含除",
    tip: "由总数求每份或份数",
    href: "/grade/4/math/g4-math-div-model",
  },
];

export function ModelGuide() {
  return (
    <section className="panel model-guide">
      <div className="panel-head">
        <h2>先分清四大数量关系模型</h2>
        <p>
          很多题不是算不会，而是加法和乘法分不清。先选对模型，再动笔计算。
        </p>
      </div>
      <div className="model-grid">
        {MODELS.map((model) => (
          <Link key={model.name} href={model.href} className="model-card">
            <h3>{model.name}</h3>
            <p className="model-formula">{model.formula}</p>
            <p>{model.tip}</p>
            <span className="text-link">去理解</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

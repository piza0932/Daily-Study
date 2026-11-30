import type { Metadata } from "next";
import { KnowledgePointPicker } from "@/components/KnowledgePointPicker";

export const metadata: Metadata = {
  title: "数学知识点 · 一键生成教案与题目",
  description:
    "汇总小学四至六年级数学全部重难点知识点，勾选后自动生成教案与配套练习，并支持导出 PDF。",
};

export default function KnowledgePage() {
  return (
    <div className="shell page-block">
      <div className="page-hero no-print">
        <p className="eyebrow">Knowledge Map · 全年级知识点</p>
        <h1 className="page-title">数学知识点 · 一键生成教案与题目</h1>
        <p>
          这里汇总了四年级至六年级全部数学重难点。勾选任意知识点，即可自动生成配套教案与练习题，并导出为
          PDF 打印或存档。
        </p>
      </div>

      <KnowledgePointPicker />
    </div>
  );
}

# 湘学日课（Daily-Study）

面向**湖南小学家长辅导**：当前阶段**只开放数学**，主攻四至六年级**数量关系模型**（加法 / 减法 / 乘法 / 除法），解决“加减乘除用错”的问题。

## 功能

- **数学模型（核心）**：加法、乘法等模型精讲 + 易混辨析
- **重难点掌握**：可标记掌握度；练习对错自动回写
- 待巩固清单：优先推送易错模型
- 家长辅导提示 + 检测练习
- 打卡作为辅助习惯（localStorage）

## 本地运行

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

生产构建：

```bash
npm run build
npm start
```

> 当前环境脚本默认使用 Webpack（`next dev --webpack` / `next build --webpack`），以兼容本机 GLIBC。

## 技术栈

- Next.js（App Router）
- TypeScript
- Tailwind CSS v4

## 内容结构

- `src/data/lessons/`：四～六年级示例课时（知识点 + 练习）
- `src/lib/progress.ts`：打卡与练习成绩（localStorage）
- 路由：`/` → `/grade/[grade]` → `/grade/[grade]/[subject]` → 课时详情；`/progress` 进度页

## 说明

示例课时为辅导向讲解与原创练习，**不是教材原文转载**。后续可按真实教学进度继续扩充内容。

import type { Metadata } from "next";
import { Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const displayFont = Noto_Serif_SC({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const bodyFont = Noto_Sans_SC({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "湘学日课｜小学数学数量关系模型",
    template: "%s｜湘学日课",
  },
  description:
    "面向湖南小学四至六年级家长：专攻数学加法、乘法等数量关系模型，跟踪重难点掌握度。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="page-main">{children}</main>
        <footer className="site-footer">
          <div className="shell">
            湘学日课 · 内容为家长辅导示例讲解，非教材原文转载。进度保存在本机浏览器。
          </div>
        </footer>
      </body>
    </html>
  );
}

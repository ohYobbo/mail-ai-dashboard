/**
 * App Router 的根布局。
 * Root layout for the App Router tree.
 *
 * 它负责挂载全局元信息、全局样式以及所有页面共享的 providers。
 * It applies global metadata, global styles, and shared providers around every page.
 */
import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "Mail AI Dashboard",
  description: "邮件 AI 分析平台前端 MVP",
};

// 根布局负责为整个应用包裹统一的 HTML 结构和全局 Provider。
export default function RootLayout({
  children,
}: Readonly<{
  // 当前路由对应的页面内容。
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {/* 所有页面都共享同一套会话、主题和查询上下文。 */}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

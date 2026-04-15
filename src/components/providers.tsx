/**
 * 全局客户端 providers。
 * Global client-side providers.
 *
 * 这里统一挂载 NextAuth 会话、React Query、Ant Design、语言包和主题 token。
 * This file wires up NextAuth session state, React Query, Ant Design, locale, and theme tokens.
 */
"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { App as AntdApp, ConfigProvider } from "antd";
import zhCN from "antd/locale/zh_CN";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import { SessionProvider } from "next-auth/react";
import { PropsWithChildren, useState } from "react";

dayjs.locale("zh-cn");

// 全局 Provider 组件，负责把会话、查询缓存和 UI 配置挂到应用根部。
export function Providers({ children }: PropsWithChildren) {
  // 只初始化一次 QueryClient，避免普通重渲染把缓存重建掉。
  // The client is created once so cache state survives normal component re-renders.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // 失败后只重试一次，避免前端无限重试。
            retry: 1,
            // 页面重新聚焦时不自动刷新，减少不必要请求。
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <AntdRegistry>
          <ConfigProvider
            locale={zhCN}
            theme={{
              token: {
                colorPrimary: "#1768ff",
                borderRadius: 14,
                colorBgLayout: "#f4f7fb",
                colorBorderSecondary: "#dbe3ef",
                fontSize: 14,
              },
            }}
          >
            <AntdApp>{children}</AntdApp>
          </ConfigProvider>
        </AntdRegistry>
      </QueryClientProvider>
    </SessionProvider>
  );
}

/**
 * 共享页面状态组件。
 * Shared page-state components.
 *
 * 这些组件用于统一各功能页的加载态、错误态和空状态展示。
 * These helpers keep loading, error, and empty-state UI consistent across feature screens.
 */
"use client";

import { Button, Empty, Result, Spin } from "antd";

// 加载态组件，用于页面级数据请求中的等待状态。
export function PageLoading() {
  return (
    <div className="flex min-h-[360px] items-center justify-center rounded-2xl bg-surface">
      <Spin size="large" />
    </div>
  );
}

interface PageErrorProps {
  // 点击重试按钮时触发的回调。
  onRetry?: () => void;
  // 自定义错误描述。
  description?: string;
}

// 错误态组件，用于展示统一的失败提示和重试按钮。
export function PageError({ onRetry, description }: PageErrorProps) {
  return (
    <div className="rounded-2xl bg-surface">
      <Result
        status="error"
        title="加载失败"
        subTitle={description ?? "当前请求未能完成，请稍后重试。"}
        extra={
          onRetry ? (
            <Button type="primary" onClick={onRetry}>
              重新加载
            </Button>
          ) : null
        }
      />
    </div>
  );
}

interface SectionEmptyProps {
  // 空状态时显示的提示文案。
  description: string;
}

// 空状态组件，用于列表为空或暂时无数据的场景。
export function SectionEmpty({ description }: SectionEmptyProps) {
  return (
    <div className="py-8">
      <Empty description={description} />
    </div>
  );
}

"use client";

import { Button, Empty, Result, Spin } from "antd";

export function PageLoading() {
  return (
    <div className="flex min-h-[360px] items-center justify-center rounded-2xl bg-surface">
      <Spin size="large" />
    </div>
  );
}

interface PageErrorProps {
  onRetry?: () => void;
  description?: string;
}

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
  description: string;
}

export function SectionEmpty({ description }: SectionEmptyProps) {
  return (
    <div className="py-8">
      <Empty description={description} />
    </div>
  );
}

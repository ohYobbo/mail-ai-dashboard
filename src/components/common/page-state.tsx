"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function PageLoading() {
  return (
    <Card>
      <CardContent className="flex min-h-[320px] flex-col items-center justify-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-border border-t-brand" />
        <p className="text-sm text-muted">正在整理最新数据…</p>
      </CardContent>
    </Card>
  );
}

interface PageErrorProps {
  onRetry?: () => void;
  description?: string;
}

export function PageError({ onRetry, description }: PageErrorProps) {
  return (
    <Card>
      <CardContent className="flex min-h-[320px] flex-col items-center justify-center gap-4 text-center">
        <div className="rounded-full bg-danger-soft px-4 py-2 text-sm font-semibold text-red-700">
          读取失败
        </div>
        <div className="max-w-md">
          <p className="text-lg font-semibold">暂时没能拿到最新数据</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            {description ?? "你可以稍后重试，或者先检查服务端接口是否可用。"}
          </p>
        </div>
        {onRetry ? <Button onClick={onRetry}>重新加载</Button> : null}
      </CardContent>
    </Card>
  );
}

interface SectionEmptyProps {
  description: string;
}

export function SectionEmpty({ description }: SectionEmptyProps) {
  return (
    <div className="rounded-[22px] border border-dashed border-border-strong bg-white/60 px-6 py-10 text-center">
      <p className="text-sm leading-6 text-muted">{description}</p>
    </div>
  );
}

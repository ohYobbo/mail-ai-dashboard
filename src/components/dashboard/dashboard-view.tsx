"use client";

import { PageHeader } from "@/components/common/page-header";
import { PageError, PageLoading, SectionEmpty } from "@/components/common/page-state";
import { PageTransition } from "@/components/common/page-transition";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDashboard } from "@/hooks/use-dashboard";
import { formatDateTime } from "@/lib/utils";

export function DashboardView() {
  const { data, isLoading, isError, refetch } = useDashboard();

  return (
    <AppShell>
      <PageTransition>
        <PageHeader
          eyebrow="Dashboard"
          title="运营概览"
          description="聚合邮箱连接、同步状态、未读邮件与报告产出。"
        />

        {isLoading ? <PageLoading /> : null}
        {!isLoading && isError ? <PageError onRetry={() => void refetch()} /> : null}

        {!isLoading && !isError && data ? (
          <div className="space-y-6">
            <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-xl">
                      <CardTitle className="text-[30px]">
                        {data.mailAuthorized ? "系统已连接邮箱" : "等待完成邮箱授权"}
                      </CardTitle>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        {data.mailAuthorized
                          ? "当前可以继续同步邮件并生成报告。"
                          : "完成 QQ 邮箱 IMAP 授权后，系统才能开始同步邮件。"}
                      </p>
                    </div>
                    <Badge variant={data.mailAuthorized ? "success" : "outline"}>
                      {data.mailAuthorized ? "已连接" : "未连接"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <StatCard label="总邮件量" value={String(data.totalEmails)} />
                    <StatCard label="未读邮件" value={String(data.unreadEmails)} />
                    <StatCard label="报告数量" value={String(data.reportCount)} />
                    <StatCard
                      label="最近同步"
                      value={data.lastSyncedAt ? formatDateTime(data.lastSyncedAt) : "--"}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl">连接状态</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <StatusRow label="邮箱授权" value={data.mailAuthorized ? "已连接" : "未连接"} />
                  <StatusRow
                    label="最后同步"
                    value={data.lastSyncedAt ? formatDateTime(data.lastSyncedAt) : "--"}
                  />
                  <StatusRow
                    label="建议操作"
                    value={data.mailAuthorized ? "查看报告" : "前往邮箱授权"}
                  />
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl">最近 5 份报告</CardTitle>
              </CardHeader>
              <CardContent>
                {data.recentReports.length ? (
                  <div className="space-y-3">
                    {data.recentReports.map((report) => (
                      <div
                        key={report.id}
                        className="flex flex-col gap-2 rounded-[20px] border border-border bg-white px-4 py-4 md:flex-row md:items-center md:justify-between"
                      >
                        <div>
                          <p className="font-semibold text-foreground">{report.title}</p>
                          <p className="mt-1 text-sm text-muted">
                            创建于 {formatDateTime(report.createdAt)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <SectionEmpty description="还没有任何报告。" />
                )}
              </CardContent>
            </Card>
          </div>
        ) : null}
      </PageTransition>
    </AppShell>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-border bg-white p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="cal-title mt-3 text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="cal-pill flex items-center justify-between rounded-[18px] px-4 py-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="text-sm font-semibold text-foreground">{value}</span>
    </div>
  );
}

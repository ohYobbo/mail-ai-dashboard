/**
 * Dashboard 功能视图。
 * Dashboard feature view.
 *
 * 它负责拉取聚合业务数据，并渲染顶部概览卡片和最近报表区域。
 * It fetches aggregate business data and renders the high-level operational overview cards.
 */
"use client";

import { Card, List, Statistic, Tag, Typography } from "antd";
import { PageHeader } from "@/components/common/page-header";
import { PageError, PageLoading, SectionEmpty } from "@/components/common/page-state";
import { AppShell } from "@/components/layout/app-shell";
import { useDashboard } from "@/hooks/use-dashboard";
import { formatDateTime } from "@/lib/utils";

// 仪表盘视图组件，负责拼装统计卡片、最近报表和授权提醒。
export function DashboardView() {
  const { data, isLoading, isError, refetch } = useDashboard();

  return (
    <AppShell>
      <PageHeader
        title="仪表盘"
        description="查看邮箱授权状态、核心统计指标与最近生成的分析报告。"
      />

      {isLoading ? <PageLoading /> : null}
      {!isLoading && isError ? <PageError onRetry={() => void refetch()} /> : null}

      {!isLoading && !isError && data ? (
        <div className="space-y-6">
          {/* 顶部统计区展示最核心的运营指标。 */}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <Card>
              <Statistic
                title="邮箱授权"
                value={data.mailAuthorized ? "已授权" : "未授权"}
                suffix={
                  <Tag color={data.mailAuthorized ? "success" : "default"}>
                    {data.mailAuthorized ? "ACTIVE" : "PENDING"}
                  </Tag>
                }
              />
            </Card>
            <Card>
              <Statistic title="邮件总数" value={data.totalEmails} />
            </Card>
            <Card>
              <Statistic title="未读邮件数" value={data.unreadEmails} />
            </Card>
            <Card>
              <Statistic title="报表总数" value={data.reportCount} />
            </Card>
            <Card>
              <Statistic
                title="最近同步时间"
                value={data.lastSyncedAt ? formatDateTime(data.lastSyncedAt) : "--"}
              />
            </Card>
          </div>

          <Card title="最近 5 条分析报告">
            {data.recentReports.length ? (
              <List
                dataSource={data.recentReports}
                renderItem={(report) => (
                  <List.Item>
                    <List.Item.Meta
                      title={report.title}
                      description={`创建时间：${formatDateTime(report.createdAt)}`}
                    />
                  </List.Item>
                )}
              />
            ) : (
              <SectionEmpty description="暂无分析报告，请先创建一条报表。" />
            )}
          </Card>

          {!data.mailAuthorized ? (
            <Card>
              {/* 未授权时给出明确的下一步操作提示。 */}
              <Typography.Text type="secondary">
                邮箱尚未授权。请前往“邮箱授权”页面填写 QQ 邮箱与授权码后再进行分析。
              </Typography.Text>
            </Card>
          ) : null}
        </div>
      ) : null}
    </AppShell>
  );
}

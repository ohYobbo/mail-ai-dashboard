/**
 * 报表功能视图。
 * Reports feature view.
 *
 * 它负责展示历史报表，并协调新建报表弹窗的打开、提交和刷新。
 * It lists historical report records and coordinates the modal used to create new report tasks.
 */
"use client";

import { App, Button, Card, Empty, Table, Tag } from "antd";
import { useState } from "react";
import { PageHeader } from "@/components/common/page-header";
import { PageError, PageLoading } from "@/components/common/page-state";
import { AppShell } from "@/components/layout/app-shell";
import { ReportCreateModal } from "@/components/reports/report-create-modal";
import { useCreateReport, useReports } from "@/hooks/use-reports";
import { formatDate, formatDateTime, getReportStatusMeta } from "@/lib/utils";
import { CreateReportPayload, ReportItem } from "@/types";

// 报表视图组件，负责查询报表列表并协调新建报表流程。
export function ReportsView() {
  const { message } = App.useApp();
  const [open, setOpen] = useState(false);
  const { data, isLoading, isError, refetch } = useReports();
  const createMutation = useCreateReport();

  // 提交新报表创建请求，并根据结果给出反馈。
  const handleCreate = async (values: CreateReportPayload) => {
    try {
      await createMutation.mutateAsync(values);
      message.success("分析报表已创建。");
      setOpen(false);
    } catch {
      message.error("创建失败，请稍后重试。");
    }
  };

  // 表格列定义集中在这里，便于统一维护展示字段和格式化逻辑。
  const columns = [
    {
      title: "标题",
      dataIndex: "title",
      key: "title",
      width: 220,
    },
    {
      title: "开始时间",
      dataIndex: "startDate",
      key: "startDate",
      render: (value: string) => formatDate(value),
    },
    {
      title: "结束时间",
      dataIndex: "endDate",
      key: "endDate",
      render: (value: string) => formatDate(value),
    },
    {
      title: "创建时间",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value: string) => formatDateTime(value),
      width: 180,
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (value: ReportItem["status"]) => {
        // 先把状态映射成界面文案和颜色，再渲染标签。
        const meta = getReportStatusMeta(value);

        return <Tag color={meta.color}>{meta.label}</Tag>;
      },
    },
    {
      title: "邮件数",
      dataIndex: "emailCount",
      key: "emailCount",
      width: 100,
    },
    {
      title: "摘要",
      dataIndex: "summary",
      key: "summary",
    },
  ];

  return (
    <AppShell>
      <PageHeader
        title="分析报表"
        description="查看历史分析结果，并按时间范围手动创建新的邮件分析报表。"
        extra={
          <Button type="primary" onClick={() => setOpen(true)}>
            新建分析报表
          </Button>
        }
      />

      {isLoading ? <PageLoading /> : null}
      {!isLoading && isError ? <PageError onRetry={() => void refetch()} /> : null}

      {!isLoading && !isError && data ? (
        <Card>
          <Table
            rowKey="id"
            dataSource={data}
            columns={columns}
            pagination={{ pageSize: 6, showSizeChanger: false }}
            scroll={{ x: 1100 }}
            locale={{ emptyText: <Empty description="暂无分析报表" /> }}
          />
        </Card>
      ) : null}

      <ReportCreateModal
        open={open}
        submitting={createMutation.isPending}
        onCancel={() => setOpen(false)}
        onSubmit={handleCreate}
      />
    </AppShell>
  );
}

"use client";

import { useState } from "react";
import { PageHeader } from "@/components/common/page-header";
import { PageError, PageLoading, SectionEmpty } from "@/components/common/page-state";
import { PageTransition } from "@/components/common/page-transition";
import { AppShell } from "@/components/layout/app-shell";
import { ReportCreateModal } from "@/components/reports/report-create-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { useCreateReport, useReports } from "@/hooks/use-reports";
import { formatDate, formatDateTime, getReportStatusMeta } from "@/lib/utils";
import { CreateReportPayload, ReportItem } from "@/types";

export function ReportsView() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const { data, isLoading, isError, refetch } = useReports();
  const createMutation = useCreateReport();

  const handleCreate = async (values: CreateReportPayload) => {
    try {
      await createMutation.mutateAsync(values);
      toast({ title: "报告任务已创建" });
      setOpen(false);
    } catch {
      toast({
        title: "创建失败",
        description: "请稍后再试。",
        variant: "error",
      });
    }
  };

  return (
    <AppShell>
      <PageTransition>
        <PageHeader
          eyebrow="Reports"
          title="报告中心"
          description="查看历史报告并创建新的分析任务。"
          extra={
            <Button size="lg" onClick={() => setOpen(true)}>
              新建报告
            </Button>
          }
        />

        {isLoading ? <PageLoading /> : null}
        {!isLoading && isError ? <PageError onRetry={() => void refetch()} /> : null}

        {!isLoading && !isError && data ? (
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl">报告列表</CardTitle>
              </CardHeader>
              <CardContent>
                {data.length ? (
                  <div className="overflow-x-auto rounded-[20px] border border-border bg-white">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>报告名称</TableHead>
                          <TableHead>开始日期</TableHead>
                          <TableHead>结束日期</TableHead>
                          <TableHead>创建时间</TableHead>
                          <TableHead>状态</TableHead>
                          <TableHead>邮件数</TableHead>
                          <TableHead>摘要</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data.map((report) => (
                          <ReportRow key={report.id} report={report} />
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <SectionEmpty description="还没有任何报告。" />
                )}
              </CardContent>
            </Card>
          </div>
        ) : null}

        <ReportCreateModal
          open={open}
          submitting={createMutation.isPending}
          onCancel={() => setOpen(false)}
          onSubmit={handleCreate}
        />
      </PageTransition>
    </AppShell>
  );
}

function ReportRow({ report }: { report: ReportItem }) {
  const meta = getReportStatusMeta(report.status);

  return (
    <TableRow>
      <TableCell className="min-w-[180px] font-medium">{report.title}</TableCell>
      <TableCell>{formatDate(report.startDate)}</TableCell>
      <TableCell>{formatDate(report.endDate)}</TableCell>
      <TableCell>{formatDateTime(report.createdAt)}</TableCell>
      <TableCell>
        <Badge variant={meta.badgeVariant}>{meta.label}</Badge>
      </TableCell>
      <TableCell>{report.emailCount}</TableCell>
      <TableCell className="min-w-[260px] text-muted">{report.summary || "--"}</TableCell>
    </TableRow>
  );
}

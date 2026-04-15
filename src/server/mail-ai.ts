/**
 * Mail AI 服务端数据层。
 * Mail AI server-side data layer.
 *
 * 它负责在 Prisma 模型和前端消费的简化 DTO 之间做转换。
 * It translates between Prisma models and the simpler shapes consumed by the frontend.
 */
import { MailAuthStatus, ReportStatus } from "@prisma/client";
import dayjs from "dayjs";
import { prisma } from "@/server/db";
import {
  CreateReportPayload,
  DashboardData,
  MailAuthInfo,
  MailAuthPayload,
  ReportItem,
} from "@/types";

// 把 Prisma 邮箱授权状态映射成前端使用的状态枚举。
function mapMailAuthStatus(status?: MailAuthStatus): MailAuthInfo["status"] {
  switch (status) {
    case "EXPIRED":
      return "expired";
    case "INVALID":
      return "invalid";
    case "ACTIVE":
    default:
      return "active";
  }
}

// 把 Prisma 的报表枚举值映射成前端 UI 使用的精简状态联合类型。
// Convert raw Prisma report enum values into the smaller UI status union used by the app.
function mapReportStatus(status: ReportStatus): ReportItem["status"] {
  switch (status) {
    case "SUCCESS":
      return "success";
    case "FAILED":
      return "failed";
    case "PENDING":
    default:
      return "pending";
  }
}

// 把可选的授权记录整理成前端始终可消费的稳定返回结构。
// Normalize the optional auth record into a stable response shape for the frontend.
function toMailAuthInfo(record: {
  // 是否已授权。
  authorized: boolean;
  // 授权邮箱。
  email: string;
  // Prisma 中保存的授权状态。
  status: MailAuthStatus;
  // 最近同步时间。
  lastSyncedAt: Date | null;
} | null): MailAuthInfo {
  if (!record) {
    return {
      authorized: false,
    };
  }

  return {
    authorized: record.authorized,
    email: record.email,
    status: mapMailAuthStatus(record.status),
    lastSyncedAt: record.lastSyncedAt?.toISOString(),
  };
}

// 把数据库里的报表行结构转换成客户端组件使用的 DTO。
// Normalize database report rows into the report DTO used by client components.
function toReportItem(report: {
  // 报表主键。
  id: string;
  // 报表标题。
  title: string;
  // 起始时间。
  startDate: Date;
  // 结束时间。
  endDate: Date;
  // 创建时间。
  createdAt: Date;
  // Prisma 中保存的状态枚举。
  status: ReportStatus;
  // 邮件数统计。
  emailCount: number;
  // 报表摘要。
  summary: string;
}): ReportItem {
  return {
    id: report.id,
    title: report.title,
    startDate: report.startDate.toISOString(),
    endDate: report.endDate.toISOString(),
    createdAt: report.createdAt.toISOString(),
    status: mapReportStatus(report.status),
    emailCount: report.emailCount,
    summary: report.summary,
  };
}

// 按用户读取邮箱授权记录，并转换成前端可用结构。
export async function getMailAuthInfo(userId: string) {
  const record = await prisma.mailAccountAuth.findUnique({
    where: { userId },
  });

  return toMailAuthInfo(record);
}

// 保存或更新用户的邮箱授权信息。
export async function saveMailAuthInfo(userId: string, payload: MailAuthPayload) {
  await prisma.mailAccountAuth.upsert({
    where: { userId },
    update: {
      // 如果已存在记录，则更新邮箱、授权码和最近同步时间。
      email: payload.email,
      authCode: payload.authCode,
      authorized: true,
      status: MailAuthStatus.ACTIVE,
      lastSyncedAt: new Date(),
    },
    create: {
      // 如果不存在记录，则为该用户创建首条授权记录。
      userId,
      email: payload.email,
      authCode: payload.authCode,
      authorized: true,
      status: MailAuthStatus.ACTIVE,
      lastSyncedAt: new Date(),
    },
  });

  return { success: true };
}

// 读取用户的全部报表记录，并转换成前端表格使用的数据结构。
export async function getReports(userId: string) {
  const reports = await prisma.report.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return reports.map(toReportItem);
}

// 为用户创建一条新的报表任务记录。
export async function createReportItem(userId: string, payload: CreateReportPayload) {
  const report = await prisma.report.create({
    data: {
      userId,
      // 标题默认使用结束日期拼出当天报表名称。
      title: `${dayjs(payload.endDate).format("YYYY-MM-DD")} 邮件分析`,
      startDate: new Date(payload.startDate),
      endDate: new Date(payload.endDate),
      status: ReportStatus.PENDING,
      emailCount: 0,
      summary: "报表任务已创建，当前正在等待邮件分析结果。",
    },
  });

  return {
    id: report.id,
    status: "pending" as const,
  };
}

// 读取仪表盘需要的聚合数据，并整理成单一响应对象。
export async function getDashboardData(userId: string): Promise<DashboardData> {
  // 并行取回 dashboard 所需的几块数据，保持 route handler 本身足够轻。
  // Fetch the dashboard building blocks together to keep the route handler lean.
  const [mailAuth, reports, reportCount] = await Promise.all([
    prisma.mailAccountAuth.findUnique({
      where: { userId },
    }),
    prisma.report.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.report.count({
      where: { userId },
    }),
  ]);

  return {
    mailAuthorized: mailAuth?.authorized ?? false,
    // 这里暂时用最近报表中的邮件数求和，后续可替换成真实邮件统计表。
    totalEmails: reports.reduce((sum, report) => sum + report.emailCount, 0),
    unreadEmails: 0,
    reportCount,
    lastSyncedAt: mailAuth?.lastSyncedAt?.toISOString(),
    recentReports: reports.map((report) => ({
      id: report.id,
      title: report.title,
      createdAt: report.createdAt.toISOString(),
    })),
  };
}

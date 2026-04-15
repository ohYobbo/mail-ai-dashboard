/**
 * 应用共享 DTO 类型定义。
 * Shared application DTOs.
 *
 * 这些类型描述了前端和后端之间交换的数据结构。
 * These types describe the payloads exchanged between the frontend and the backend layer.
 */
export interface User {
  // 用户主键。
  id: string;
  // 用户展示名称。
  name: string;
  // 用户登录邮箱。
  email: string;
}

export interface MailAuthInfo {
  // 当前邮箱是否已经完成授权。
  authorized: boolean;
  // 已授权时保存的邮箱地址。
  email?: string;
  // 授权记录状态，用于界面展示。
  status?: "active" | "expired" | "invalid";
  // 最近一次同步时间。
  lastSyncedAt?: string;
}

export interface DashboardData {
  // 当前邮箱是否已授权。
  mailAuthorized: boolean;
  // 邮件总数统计。
  totalEmails: number;
  // 未读邮件数量。
  unreadEmails: number;
  // 报表总数。
  reportCount: number;
  // 最近同步时间。
  lastSyncedAt?: string;
  // 最近报表摘要列表。
  recentReports: {
    // 报表主键。
    id: string;
    // 报表标题。
    title: string;
    // 报表创建时间。
    createdAt: string;
  }[];
}

export interface ReportItem {
  // 报表主键。
  id: string;
  // 报表标题。
  title: string;
  // 分析起始时间。
  startDate: string;
  // 分析结束时间。
  endDate: string;
  // 报表创建时间。
  createdAt: string;
  // 报表处理状态。
  status: "pending" | "success" | "failed";
  // 本次报表统计到的邮件数量。
  emailCount: number;
  // 报表摘要文案。
  summary: string;
}

export interface MailAuthPayload {
  // 用户填写的 QQ 邮箱地址。
  email: string;
  // 用户填写的 IMAP 授权码。
  authCode: string;
}

export interface CreateReportPayload {
  // 报表分析起始时间。
  startDate: string;
  // 报表分析结束时间。
  endDate: string;
}

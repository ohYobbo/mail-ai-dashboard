/**
 * 前端接口请求工具。
 * Frontend API request helpers.
 *
 * 它把 fetch 的公共配置和所有接口地址统一放在一个地方管理。
 * This file keeps fetch configuration and endpoint URLs in one place for all client-side hooks.
 */
import {
  CreateReportPayload,
  DashboardData,
  MailAuthInfo,
  MailAuthPayload,
  ReportItem,
} from "@/types";

// 通用请求函数，统一处理 headers、禁用缓存和错误抛出。
async function request<T>(input: string, init?: RequestInit): Promise<T> {
  // 使用 `cache: "no-store"`，避免不同请求之间复用过期数据。
  // `cache: "no-store"` prevents stale dashboard data from being reused between requests.
  const response = await fetch(input, {
    cache: "no-store",
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    // 接口失败时把服务端文本错误透传出来，方便界面层统一处理。
    const errorText = await response.text();
    throw new Error(errorText || "Request failed");
  }

  return response.json() as Promise<T>;
}

// 读取邮箱授权信息。
export function getMailAuth() {
  return request<MailAuthInfo>("/api/mail-auth");
}

// 保存邮箱授权信息。
export function saveMailAuth(payload: MailAuthPayload) {
  return request<{ success: boolean }>("/api/mail-auth", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// 读取仪表盘聚合数据。
export function getDashboard() {
  return request<DashboardData>("/api/dashboard");
}

// 读取报表列表。
export function getReports() {
  return request<ReportItem[]>("/api/reports");
}

// 创建新的报表任务。
export function createReport(payload: CreateReportPayload) {
  return request<{ id: string; status: string }>("/api/reports", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

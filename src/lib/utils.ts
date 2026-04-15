/**
 * 轻量展示工具函数。
 * Lightweight presentation utilities.
 *
 * 这些函数主要负责格式化日期，以及把后端状态映射成 UI 文案和颜色。
 * These helpers format dates and map backend status values to UI labels and colors.
 */
import dayjs from "dayjs";
import { MailAuthInfo, ReportItem } from "@/types";

// 把日期字符串格式化成仅日期的显示形式。
export function formatDate(value?: string) {
  return value ? dayjs(value).format("YYYY-MM-DD") : "--";
}

// 把日期字符串格式化成日期加时间的显示形式。
export function formatDateTime(value?: string) {
  return value ? dayjs(value).format("YYYY-MM-DD HH:mm") : "--";
}

// 根据邮箱授权状态生成界面标签文案和颜色。
export function getMailAuthStatusMeta(info?: MailAuthInfo) {
  if (!info?.authorized) {
    return { label: "未授权", color: "default" as const };
  }

  if (info.status === "expired") {
    return { label: "已失效", color: "warning" as const };
  }

  return { label: "已授权", color: "success" as const };
}

// 根据报表状态生成对应的界面标签文案和颜色。
export function getReportStatusMeta(status: ReportItem["status"]) {
  switch (status) {
    case "success":
      return { label: "成功", color: "success" as const };
    case "failed":
      return { label: "失败", color: "error" as const };
    default:
      return { label: "处理中", color: "processing" as const };
  }
}

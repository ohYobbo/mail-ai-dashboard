import dayjs from "dayjs";
import { MailAuthInfo, ReportItem } from "@/types";

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function formatDate(value?: string) {
  return value ? dayjs(value).format("YYYY-MM-DD") : "--";
}

export function formatDateTime(value?: string) {
  return value ? dayjs(value).format("YYYY-MM-DD HH:mm") : "--";
}

export function getMailAuthStatusMeta(info?: MailAuthInfo) {
  if (!info?.authorized) {
    return {
      label: "未连接",
      badgeVariant: "outline" as const,
    };
  }

  if (info.status === "expired") {
    return {
      label: "已过期",
      badgeVariant: "warning" as const,
    };
  }

  return {
    label: "已连接",
    badgeVariant: "success" as const,
  };
}

export function getReportStatusMeta(status: ReportItem["status"]) {
  switch (status) {
    case "success":
      return { label: "已完成", badgeVariant: "success" as const };
    case "failed":
      return { label: "失败", badgeVariant: "danger" as const };
    default:
      return { label: "处理中", badgeVariant: "default" as const };
  }
}

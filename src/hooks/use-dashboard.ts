/**
 * Dashboard 数据 hook。
 * Dashboard data hook.
 *
 * 它把 dashboard 查询封装起来，组件只需一次导入就能拿到缓存数据。
 * It wraps the dashboard query so components can consume cached data with a single import.
 */
"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "@/lib/request";

// 仪表盘查询 hook，统一封装 query key 和请求函数。
export function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  });
}

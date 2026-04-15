/**
 * 报表相关 hooks。
 * Reports hooks.
 *
 * 它们对外提供报表列表查询缓存和新建报表 mutation。
 * They expose cached report loading and report creation mutations for the reports feature.
 */
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createReport, getReports } from "@/lib/request";

// 读取报表列表的查询 hook。
export function useReports() {
  return useQuery({
    queryKey: ["reports"],
    queryFn: getReports,
  });
}

// 创建新报表的 mutation hook。
export function useCreateReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createReport,
    onSuccess: async () => {
      // 新报表会影响报表列表和仪表盘统计，因此两个查询都要失效。
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["reports"] }),
        queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
      ]);
    },
  });
}

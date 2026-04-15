/**
 * 邮箱授权相关 hooks。
 * Mail authorization hooks.
 *
 * 它们集中封装了读取和保存邮箱授权信息所需的 query / mutation 行为。
 * They centralize query and mutation behavior for reading and saving mailbox authorization data.
 */
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMailAuth, saveMailAuth } from "@/lib/request";

// 读取邮箱授权信息的查询 hook。
export function useMailAuth() {
  return useQuery({
    queryKey: ["mail-auth"],
    queryFn: getMailAuth,
  });
}

// 保存邮箱授权信息的 mutation hook。
export function useSaveMailAuth() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveMailAuth,
    onSuccess: async () => {
      // 授权信息更新后，相关页面依赖的数据都需要重新拉取。
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["mail-auth"] }),
        queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
      ]);
    },
  });
}

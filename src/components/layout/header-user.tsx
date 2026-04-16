"use client";

import { signOut, useSession } from "next-auth/react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function HeaderUser() {
  const { data } = useSession();
  const initials = (data?.user?.name ?? "Admin").slice(0, 2).toUpperCase();

  return (
    <div className="cal-pill flex items-center gap-3 rounded-[20px] px-3 py-2">
      <Avatar fallback={initials} />
      <div className="hidden min-w-0 md:block">
        <p className="truncate text-sm font-semibold text-foreground">
          {data?.user?.name ?? "Admin"}
        </p>
        <p className="truncate text-xs text-muted">
          {data?.user?.email ?? "admin@example.com"}
        </p>
      </div>
      <Button variant="ghost" size="sm" onClick={() => signOut({ callbackUrl: "/login" })}>
        退出
      </Button>
    </div>
  );
}

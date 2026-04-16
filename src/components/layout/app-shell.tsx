"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { HeaderUser } from "./header-user";

const navItems = [
  { href: "/dashboard", label: "概览" },
  { href: "/reports", label: "报告" },
  { href: "/mail-auth", label: "邮箱授权" },
];

export function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <div className="app-shell-grid min-h-screen px-3 py-3 md:px-5 md:py-5">
      <div className="mx-auto flex min-h-[calc(100vh-24px)] w-full max-w-[1480px] gap-4">
        <aside className="cal-panel flex min-h-[calc(100vh-24px)] w-[270px] flex-col rounded-[30px] px-5 py-5">
          <div className="rounded-[20px] bg-white/80 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white">
                MA
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">Mail AI</p>
                <p className="text-sm text-muted">工作台</p>
              </div>
            </div>
          </div>

          <nav className="mt-8 flex flex-1 flex-col gap-2">
            {navItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center rounded-[18px] border border-transparent px-4 py-3 text-sm font-medium transition-all duration-200",
                    active
                      ? "bg-slate-950 !text-white"
                      : "text-muted hover:-translate-y-0.5 hover:border-slate-200/80 hover:bg-white hover:text-foreground hover:shadow-[0_10px_24px_rgba(15,23,42,0.08)]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="min-h-full flex-1">
          <header className="cal-panel flex flex-col gap-4 rounded-[30px] border border-border px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <h2 className="cal-title text-3xl font-semibold">Mail AI Dashboard</h2>
            </div>
            <HeaderUser />
          </header>

          <main className="pt-4">
            <Card className="rounded-[30px]">
              <CardContent className="p-5 md:p-8">{children}</CardContent>
            </Card>
          </main>
        </div>
      </div>
    </div>
  );
}

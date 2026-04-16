"use client";

import { useState } from "react";
import { PageHeader } from "@/components/common/page-header";
import { PageError, PageLoading } from "@/components/common/page-state";
import { PageTransition } from "@/components/common/page-transition";
import { AppShell } from "@/components/layout/app-shell";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useMailAuth, useSaveMailAuth } from "@/hooks/use-mail-auth";
import { formatDateTime, getMailAuthStatusMeta } from "@/lib/utils";
import { MailAuthPayload } from "@/types";

export function MailAuthView() {
  const { toast } = useToast();
  const { data, isLoading, isError, refetch } = useMailAuth();
  const saveMutation = useSaveMailAuth();
  const [form, setForm] = useState<MailAuthPayload>({ email: "", authCode: "" });
  const [errors, setErrors] = useState<{ email?: string; authCode?: string }>({});

  const statusMeta = getMailAuthStatusMeta(data);
  const emailValue = form.email || data?.email || "";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { email?: string; authCode?: string } = {};
    if (!emailValue) {
      nextErrors.email = "请输入 QQ 邮箱地址。";
    } else if (!emailValue.endsWith("@qq.com")) {
      nextErrors.email = "当前仅支持 QQ 邮箱地址。";
    }

    if (!form.authCode) {
      nextErrors.authCode = "请输入 IMAP 授权码。";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      return;
    }

    try {
      await saveMutation.mutateAsync({
        email: emailValue,
        authCode: form.authCode,
      });
      toast({ title: "授权信息已保存" });
      setForm({ email: emailValue, authCode: "" });
    } catch {
      toast({
        title: "保存失败",
        description: "请稍后再试。",
        variant: "error",
      });
    }
  };

  return (
    <AppShell>
      <PageTransition>
        <PageHeader
          eyebrow="Mailbox Auth"
          title="邮箱授权"
          description="配置 QQ 邮箱 IMAP 授权码。"
        />

        {isLoading ? <PageLoading /> : null}
        {!isLoading && isError ? <PageError onRetry={() => void refetch()} /> : null}

        {!isLoading && !isError && data ? (
          <div className="grid gap-4 xl:grid-cols-[1.05fr_1.2fr]">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl">授权步骤</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <Alert>
                  <AlertTitle>说明</AlertTitle>
                  <AlertDescription>
                    当前通过 QQ 邮箱 IMAP 授权码接入，授权码仅用于服务端拉取邮件，不等同于邮箱登录密码。
                  </AlertDescription>
                </Alert>

                <div className="rounded-[22px] border border-border bg-white p-5">
                  <ol className="space-y-4 text-sm leading-7 text-muted">
                    <li>1. 登录 QQ 邮箱并进入设置页面。</li>
                    <li>2. 开启 IMAP/SMTP 服务并完成安全验证。</li>
                    <li>3. 复制系统生成的授权码。</li>
                    <li>4. 回到当前页面填写邮箱和授权码。</li>
                  </ol>
                </div>

                <Button
                  variant="secondary"
                  onClick={() =>
                    window.open("https://mail.qq.com/", "_blank", "noopener,noreferrer")
                  }
                >
                  打开 QQ 邮箱
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl">连接信息</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6 flex flex-wrap items-center gap-3 rounded-[20px] bg-surface-muted px-4 py-4">
                  <span className="text-sm font-medium">当前状态</span>
                  <Badge variant={statusMeta.badgeVariant}>{statusMeta.label}</Badge>
                  {data.email ? <span className="text-sm text-muted">邮箱：{data.email}</span> : null}
                  {data.lastSyncedAt ? (
                    <span className="text-sm text-muted">
                      最近同步：{formatDateTime(data.lastSyncedAt)}
                    </span>
                  ) : null}
                </div>

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <Field label="QQ 邮箱" error={errors.email}>
                    <Input
                      type="email"
                      placeholder="123456@qq.com"
                      value={emailValue}
                      onChange={(e) =>
                        setForm((current) => ({ ...current, email: e.target.value }))
                      }
                    />
                  </Field>
                  <Field
                    label="IMAP 授权码"
                    error={errors.authCode}
                    hint="授权码在 QQ 邮箱设置页生成，不是邮箱登录密码。"
                  >
                    <Input
                      type="password"
                      placeholder="输入 IMAP 授权码"
                      value={form.authCode}
                      onChange={(e) =>
                        setForm((current) => ({ ...current, authCode: e.target.value }))
                      }
                    />
                  </Field>
                  <Button disabled={saveMutation.isPending} type="submit">
                    {saveMutation.isPending ? "保存中…" : "保存授权信息"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        ) : null}
      </PageTransition>
    </AppShell>
  );
}

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground">{label}</span>
      {children}
      {hint ? <p className="mt-2 text-sm text-muted">{hint}</p> : null}
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
    </label>
  );
}

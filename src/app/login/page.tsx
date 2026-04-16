"use client";

import { motion } from "framer-motion";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface LoginFormValues {
  username: string;
  password: string;
}

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

export default function LoginPage() {
  const router = useRouter();
  const { status } = useSession();
  const [form, setForm] = useState<LoginFormValues>({
    username: "admin@example.com",
    password: "123456",
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [router, status]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(undefined);

    try {
      const result = await signIn("credentials", {
        username: form.username,
        password: form.password,
        redirect: false,
      });

      setSubmitting(false);

      if (result?.error) {
        setErrorMessage("登录失败，请检查账号或密码。");
        return;
      }

      router.replace("/dashboard");
    } catch {
      setSubmitting(false);
      setErrorMessage("登录过程中出现异常，请稍后再试。");
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(17,24,39,0.08),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.12),_transparent_28%),linear-gradient(180deg,_#f8fafc_0%,_#f4f7fb_45%,_#edf2f7_100%)]" />
      <div className="absolute left-[10%] top-[12%] h-40 w-40 rounded-full bg-white/30 blur-3xl" />
      <div className="absolute bottom-[8%] right-[10%] h-52 w-52 rounded-full bg-slate-200/40 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.section
          className="hidden lg:block"
          initial="initial"
          animate="animate"
          transition={{ staggerChildren: 0.08 }}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.45, ease: "easeOut" }}>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm text-slate-700 backdrop-blur">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-950 text-xs font-semibold text-white">
                MA
              </span>
              <span>Mail AI Dashboard</span>
            </div>

            <h1 className="cal-title max-w-2xl text-5xl font-semibold leading-[1.02] text-slate-950">
              进入你的邮件分析工作台
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
              登录后查看邮件同步状态、管理邮箱授权，并生成结构化分析报告。
            </p>
          </motion.div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, x: 56, scale: 0.985 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <Card className="relative w-full rounded-[36px] border-white/70 bg-white/92 shadow-[0_24px_80px_rgba(15,23,42,0.14)] backdrop-blur">
            <CardContent className="p-8 md:p-10">
              <div className="mb-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(15,23,42,0.22)]">
                  MA
                </div>
                <h2 className="cal-title text-3xl font-semibold text-foreground">登录</h2>
                <p className="mt-2 text-sm leading-7 text-muted">
                  输入账号信息后进入控制台。
                </p>
              </div>

              {errorMessage ? (
                <Alert variant="error" className="mb-6">
                  <AlertTitle>登录失败</AlertTitle>
                  <AlertDescription>{errorMessage}</AlertDescription>
                </Alert>
              ) : null}

              <form className="space-y-5" onSubmit={handleSubmit}>
                <Field label="邮箱 / 用户名">
                  <Input
                    placeholder="admin@example.com"
                    value={form.username}
                    onChange={(e) =>
                      setForm((current) => ({ ...current, username: e.target.value }))
                    }
                  />
                </Field>

                <Field label="密码">
                  <Input
                    type="password"
                    placeholder="请输入密码"
                    value={form.password}
                    onChange={(e) =>
                      setForm((current) => ({ ...current, password: e.target.value }))
                    }
                  />
                </Field>

                <Button className="mt-2 w-full" size="lg" disabled={submitting} type="submit">
                  {submitting ? "登录中…" : "进入工作台"}
                </Button>
              </form>

              <div className="mt-6 rounded-[18px] border border-border bg-slate-50/80 px-4 py-3 text-sm text-muted">
                默认演示账号已预填，可直接登录体验。
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

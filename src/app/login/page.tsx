/**
 * 登录页。
 * Login page.
 *
 * 它渲染账号密码登录表单，并把已登录用户从登录页重定向走。
 * It renders the credentials form and redirects authenticated users away from the login screen.
 */
"use client";

import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Form, Input, Typography } from "antd";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface LoginFormValues {
  // 登录用账号，这里实际使用邮箱。
  username: string;
  // 用户输入的明文密码。
  password: string;
}

// 登录页组件，负责处理凭证登录和登录成功后的跳转。
export default function LoginPage() {
  const router = useRouter();
  const { status } = useSession();
  const [form] = Form.useForm<LoginFormValues>();
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();

  useEffect(() => {
    // 如果当前已经有会话，直接离开登录页。
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [router, status]);

  // 提交登录表单，并调用 NextAuth 的 credentials 登录流程。
  const handleFinish = async (values: LoginFormValues) => {
    // 提交前先进入加载态，并清空上一次错误提示。
    setSubmitting(true);
    setErrorMessage(undefined);

    // 使用不自动跳转模式，这样可以由当前页面自行控制错误和跳转时机。
    const result = await signIn("credentials", {
      username: values.username,
      password: values.password,
      redirect: false,
    });

    // 请求结束后无论成功失败都要关闭按钮加载状态。
    setSubmitting(false);

    if (result?.error) {
      // 登录失败时保留在当前页，并显示统一错误信息。
      setErrorMessage("账号或密码错误，请使用 README 中的测试账号登录。");
      return;
    }

    // 登录成功后跳转到主页面。
    router.replace("/dashboard");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#eef5ff,_#f4f7fb_45%,_#edf2f7)] px-4 py-10">
      <Card className="w-full max-w-md rounded-2xl shadow-sm" styles={{ body: { padding: 32 } }}>
        <div className="mb-8 text-center">
          <Typography.Title level={2} className="!mb-2">
            Mail AI Dashboard
          </Typography.Title>
          <Typography.Paragraph type="secondary" className="!mb-0">
            登录后进入邮件 AI 分析后台
          </Typography.Paragraph>
        </div>

        {errorMessage ? (
          <Alert className="mb-6" message={errorMessage} type="error" showIcon />
        ) : null}

        <Form
          form={form}
          layout="vertical"
          initialValues={{ username: "admin@example.com", password: "123456" }}
          onFinish={handleFinish}
          size="large"
        >
          <Form.Item
            label="邮箱 / 用户名"
            name="username"
            rules={[{ required: true, message: "请输入邮箱或用户名" }]}
          >
            <Input prefix={<MailOutlined />} placeholder="admin@example.com" />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" />
          </Form.Item>

          <Button block type="primary" htmlType="submit" loading={submitting}>
            登录
          </Button>
        </Form>
      </Card>
    </main>
  );
}

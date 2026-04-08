"use client";

import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Form, Input, Typography } from "antd";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface LoginFormValues {
  username: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();
  const { status } = useSession();
  const [form] = Form.useForm<LoginFormValues>();
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [router, status]);

  const handleFinish = async (values: LoginFormValues) => {
    setSubmitting(true);
    setErrorMessage(undefined);

    const result = await signIn("credentials", {
      username: values.username,
      password: values.password,
      redirect: false,
    });

    setSubmitting(false);

    if (result?.error) {
      setErrorMessage("账号或密码错误，请使用 README 中的测试账号登录。");
      return;
    }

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

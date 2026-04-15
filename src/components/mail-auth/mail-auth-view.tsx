/**
 * 邮箱授权功能视图。
 * Mail authorization feature view.
 *
 * 它负责引导用户获取 QQ 邮箱 IMAP 授权码，并把信息保存到后端。
 * It teaches the user how to obtain a QQ mail IMAP authorization code and save it to the backend.
 */
"use client";

import { useEffect } from "react";
import { Alert, App, Button, Card, Form, Input, Space, Steps, Tag, Typography } from "antd";
import { ExportOutlined } from "@ant-design/icons";
import { PageHeader } from "@/components/common/page-header";
import { PageError, PageLoading } from "@/components/common/page-state";
import { AppShell } from "@/components/layout/app-shell";
import { useMailAuth, useSaveMailAuth } from "@/hooks/use-mail-auth";
import { formatDateTime, getMailAuthStatusMeta } from "@/lib/utils";
import { MailAuthPayload } from "@/types";

// 邮箱授权视图，负责展示授权说明、当前状态和授权信息表单。
export function MailAuthView() {
  const { message } = App.useApp();
  const [form] = Form.useForm<MailAuthPayload>();
  const { data, isLoading, isError, refetch } = useMailAuth();
  const saveMutation = useSaveMailAuth();

  const handleOpenQqMail = () => {
    // 真正的 QQ 邮箱授权流程仍然发生在服务商网站，而不是本项目内部。
    // The actual QQ mail setup still happens on the provider site, not inside this app.
    window.open("https://mail.qq.com/", "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    if (!data?.email) {
      return;
    }

    // 读取到现有邮箱后回填表单，但不回填授权码，避免在界面中暴露敏感信息。
    form.setFieldsValue({
      email: data.email,
      authCode: "",
    });
  }, [data?.email, form]);

  // 保存用户填写的邮箱和授权码。
  const handleSubmit = async (values: MailAuthPayload) => {
    try {
      await saveMutation.mutateAsync(values);
      message.success("邮箱授权信息已保存。");
    } catch {
      message.error("保存失败，请稍后重试。");
    }
  };

  const statusMeta = getMailAuthStatusMeta(data);

  return (
    <AppShell>
      <PageHeader
        title="QQ 邮箱授权"
        description="当前 MVP 仅支持 QQ 邮箱。用户需先在 QQ 邮箱开启 IMAP 并生成授权码。"
      />

      {isLoading ? <PageLoading /> : null}
      {!isLoading && isError ? <PageError onRetry={() => void refetch()} /> : null}

      {!isLoading && !isError && data ? (
        <Card className="max-w-3xl">
          <Space direction="vertical" size={20} className="w-full">
            <Alert
              type="info"
              showIcon
              message="授权说明"
              description="当前 MVP 不支持像 OAuth 那样直接扫码回调拿凭证。你需要先在 QQ 邮箱网页端开启 IMAP，并复制生成的授权码，再回到这里填写。"
            />

            <Card
              size="small"
              title="获取授权码"
              extra={
                <Button type="primary" ghost icon={<ExportOutlined />} onClick={handleOpenQqMail}>
                  去 QQ 邮箱获取授权码
                </Button>
              }
            >
              <Steps
                direction="vertical"
                size="small"
                items={[
                  {
                    title: "打开 QQ 邮箱网页版",
                    description: "登录你的 QQ 邮箱账号。",
                  },
                  {
                    title: "进入设置并开启 IMAP",
                    description: "在“设置 -> 账户”中开启 IMAP/SMTP 服务。",
                  },
                  {
                    title: "完成安全验证",
                    description: "QQ 邮箱可能要求短信验证或扫码验证。",
                  },
                  {
                    title: "复制授权码并粘贴回来",
                    description: "生成的授权码不是 QQ 密码，请将它填写到下方表单。",
                  },
                ]}
              />
            </Card>

            <div className="flex flex-wrap items-center gap-3 rounded-xl bg-surface-muted p-4">
              <Typography.Text className="font-medium">当前授权状态</Typography.Text>
              <Tag color={statusMeta.color}>{statusMeta.label}</Tag>
              {data.email ? <Typography.Text>邮箱：{data.email}</Typography.Text> : null}
              {data.lastSyncedAt ? (
                <Typography.Text type="secondary">
                  最近同步：{formatDateTime(data.lastSyncedAt)}
                </Typography.Text>
              ) : null}
            </div>

            <Form form={form} layout="vertical" onFinish={handleSubmit}>
              <Form.Item
                label="QQ 邮箱"
                name="email"
                rules={[
                  { required: true, message: "请输入 QQ 邮箱" },
                  { type: "email", message: "请输入正确的邮箱格式" },
                  {
                    // 当前产品阶段只允许录入 QQ 邮箱地址。
                    validator: (_, value: string) =>
                      value?.endsWith("@qq.com")
                        ? Promise.resolve()
                        : Promise.reject(new Error("当前仅支持 QQ 邮箱")),
                  },
                ]}
              >
                <Input placeholder="123456@qq.com" />
              </Form.Item>

              <Form.Item
                label="授权码"
                name="authCode"
                rules={[{ required: true, message: "请输入 QQ 邮箱授权码" }]}
                extra="授权码由 QQ 邮箱网页端生成，不是你的 QQ 登录密码。"
              >
                <Input.Password placeholder="请输入 IMAP 授权码" />
              </Form.Item>

              <Button type="primary" htmlType="submit" loading={saveMutation.isPending}>
                保存授权信息
              </Button>
            </Form>
          </Space>
        </Card>
      ) : null}
    </AppShell>
  );
}

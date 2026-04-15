/**
 * 顶部栏用户信息组件。
 * Header user widget.
 *
 * 它展示当前登录用户信息，并提供退出登录操作。
 * It shows the current session user and exposes the logout action in the top navigation.
 */
"use client";

import { LogoutOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Button, Space, Typography } from "antd";
import { signOut, useSession } from "next-auth/react";

// 顶栏右侧用户区域，显示当前用户并提供退出登录能力。
export function HeaderUser() {
  const { data } = useSession();

  return (
    <Space size={12}>
      <Avatar icon={<UserOutlined />} />
      <div className="hidden text-right md:block">
        <Typography.Text className="block font-medium">
          {data?.user?.name ?? "Admin"}
        </Typography.Text>
        <Typography.Text type="secondary">{data?.user?.email}</Typography.Text>
      </div>
      <Button
        icon={<LogoutOutlined />}
        // 退出后回到登录页，保证会话切换路径清晰。
        onClick={() => signOut({ callbackUrl: "/login" })}
      >
        退出登录
      </Button>
    </Space>
  );
}

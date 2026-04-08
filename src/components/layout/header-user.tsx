"use client";

import { LogoutOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Button, Space, Typography } from "antd";
import { signOut, useSession } from "next-auth/react";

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
        onClick={() => signOut({ callbackUrl: "/login" })}
      >
        退出登录
      </Button>
    </Space>
  );
}

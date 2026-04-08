"use client";

import {
  DashboardOutlined,
  FileTextOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { Layout, Menu, Typography } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";
import { HeaderUser } from "./header-user";

const { Header, Sider, Content } = Layout;

const menuItems = [
  {
    key: "/dashboard",
    icon: <DashboardOutlined />,
    label: <Link href="/dashboard">Dashboard</Link>,
  },
  {
    key: "/reports",
    icon: <FileTextOutlined />,
    label: <Link href="/reports">分析报表</Link>,
  },
  {
    key: "/mail-auth",
    icon: <MailOutlined />,
    label: <Link href="/mail-auth">邮箱授权</Link>,
  },
];

export function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <Layout className="min-h-screen">
      <Sider
        breakpoint="lg"
        collapsedWidth={72}
        theme="light"
        width={240}
        className="border-r border-border-color/80"
      >
        <div className="flex h-16 items-center px-6">
          <div>
            <Typography.Title level={4} className="!mb-0">
              Mail AI
            </Typography.Title>
            <Typography.Text type="secondary">Dashboard</Typography.Text>
          </div>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[pathname]}
          items={menuItems}
          className="border-e-0 px-3"
        />
      </Sider>

      <Layout>
        <Header className="flex h-16 items-center justify-end border-b border-border-color/80 bg-surface px-4 md:px-6">
          <HeaderUser />
        </Header>

        <Content className="bg-background px-4 py-6 md:px-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </Content>
      </Layout>
    </Layout>
  );
}

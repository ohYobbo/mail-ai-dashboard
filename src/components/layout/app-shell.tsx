/**
 * 已登录用户的主应用壳层。
 * Main authenticated application shell.
 *
 * 它负责渲染侧边栏、顶部栏以及内部页面共用的内容容器。
 * It renders the shared sidebar, top bar, and constrained content container used by internal pages.
 */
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
    label: <Link href="/dashboard">仪表盘</Link>,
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

// 应用主壳层组件，负责统一后台页面的导航和内容区域。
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
            <Typography.Text type="secondary">邮件分析后台</Typography.Text>
          </div>
        </div>
        <Menu
          mode="inline"
          // 根据当前路径高亮对应菜单项。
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

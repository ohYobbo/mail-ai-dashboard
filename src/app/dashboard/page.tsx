/**
 * Dashboard 路由入口。
 * Dashboard route entry.
 *
 * 这个文件只保留路由层职责，实际展示交给 dashboard 功能组件。
 * It keeps routing concerns separate and hands rendering to the dashboard feature component.
 */
import { DashboardView } from "@/components/dashboard/dashboard-view";

// 仪表盘页面入口，实际渲染逻辑交给功能组件。
export default function DashboardPage() {
  return <DashboardView />;
}

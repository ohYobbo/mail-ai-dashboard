/**
 * 报表页路由入口。
 * Reports route entry.
 *
 * 这里负责挂载报表列表和新建报表的功能视图。
 * It mounts the report list and report creation experience.
 */
import { ReportsView } from "@/components/reports/reports-view";

// 报表页面入口，负责挂载报表功能视图。
export default function ReportsPage() {
  return <ReportsView />;
}

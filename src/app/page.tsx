/**
 * 应用根入口页。
 * Root entry page.
 *
 * 这个页面本身不展示内容，只负责立即把用户重定向到 dashboard 流程。
 * The app does not render content here and immediately redirects users to the dashboard flow.
 */
import { redirect } from "next/navigation";

// 根页面只负责把用户导向默认主页面。
export default function Home() {
  // 直接跳到仪表盘，避免根路径停留空白页。
  redirect("/dashboard");
}

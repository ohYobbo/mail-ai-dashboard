/**
 * 邮箱授权页路由入口。
 * Mail authorization route entry.
 *
 * 这个文件负责挂载保存 QQ 邮箱授权信息的功能组件。
 * It mounts the feature component that lets the user save QQ mail authorization data.
 */
import { MailAuthView } from "@/components/mail-auth/mail-auth-view";

// 邮箱授权页面入口，负责挂载邮箱授权视图。
export default function MailAuthPage() {
  return <MailAuthView />;
}

/**
 * 真实 dashboard 接口。
 * Real dashboard API.
 *
 * 它会校验当前会话，并返回当前登录用户的 dashboard 聚合数据。
 * It verifies the current session and returns the dashboard aggregate data for the logged-in user.
 */
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getDashboardData } from "@/server/mail-ai";

// 返回当前登录用户的仪表盘聚合数据。
export async function GET() {
  // Route Handler 是公开 HTTP 入口，所以这里必须显式做鉴权。
  // Route handlers are public HTTP endpoints, so they must enforce auth explicitly.
  const session = await auth();

  if (!session?.user?.id) {
    // 未登录时返回 401，避免泄露任何业务数据。
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // 只按当前用户维度读取数据，避免跨用户读到别人的信息。
  const data = await getDashboardData(session.user.id);

  return NextResponse.json(data);
}

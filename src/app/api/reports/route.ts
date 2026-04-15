/**
 * 真实报表接口。
 * Real reports API.
 *
 * 它为已登录用户提供报表列表和新建报表任务能力。
 * It lists saved reports and creates new report tasks for the authenticated user.
 */
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createReportItem, getReports } from "@/server/mail-ai";

// 返回当前登录用户的报表列表。
export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // 按创建时间倒序读取当前用户的报表记录。
  const data = await getReports(session.user.id);

  return NextResponse.json(data);
}

// 为当前登录用户创建一条新的报表任务。
export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // 读取前端提交的开始时间和结束时间。
  const body = (await request.json()) as {
    // 报表查询起始时间。
    startDate: string;
    // 报表查询结束时间。
    endDate: string;
  };
  // 在数据库中创建一条待处理状态的报表任务。
  const data = await createReportItem(session.user.id, body);

  return NextResponse.json(data);
}

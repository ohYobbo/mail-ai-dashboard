/**
 * 真实邮箱授权接口。
 * Real mail authorization API.
 *
 * 它负责读取和更新当前用户保存的邮箱授权记录。
 * It reads and updates the current user's saved mailbox authorization record.
 */
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getMailAuthInfo, saveMailAuthInfo } from "@/server/mail-ai";

// 读取当前登录用户的邮箱授权信息。
export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // 读取数据库中的当前用户授权记录，并返回给前端。
  const data = await getMailAuthInfo(session.user.id);

  return NextResponse.json(data);
}

// 保存当前登录用户提交的邮箱授权信息。
export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // 从请求体中取出用户填写的邮箱和授权码。
  const body = (await request.json()) as {
    // 用户提交的邮箱地址。
    email: string;
    // 用户提交的授权码。
    authCode: string;
  };
  // 按当前用户维度写入或更新授权记录。
  const result = await saveMailAuthInfo(session.user.id, body);

  return NextResponse.json(result);
}

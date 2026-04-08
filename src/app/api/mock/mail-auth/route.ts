import { NextResponse } from "next/server";
import { getMailAuthInfo, saveMailAuthInfo } from "@/mocks/db";

export async function GET() {
  const data = await getMailAuthInfo();

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = (await request.json()) as { email: string; authCode: string };
  const result = await saveMailAuthInfo(body);

  return NextResponse.json(result);
}

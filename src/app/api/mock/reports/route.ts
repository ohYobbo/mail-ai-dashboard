import { NextResponse } from "next/server";
import { createReportItem, getReports } from "@/mocks/db";

export async function GET() {
  const data = await getReports();

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = (await request.json()) as { startDate: string; endDate: string };
  const data = await createReportItem(body);

  return NextResponse.json(data);
}

/**
 * 数据库初始化脚本。
 * Database seed script.
 *
 * 它会创建默认管理员账号和一小批本地开发用的演示数据。
 * It creates the default admin user and a small set of demo records for local development.
 */
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { MailAuthStatus, PrismaClient, ReportStatus } from "@prisma/client";

const connectionString = process.env.DIRECT_URL ?? process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DIRECT_URL or DATABASE_URL is required for Prisma seed.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

// 初始化数据库演示数据。
async function main() {
  // 先生成默认管理员账号的密码哈希。
  const passwordHash = await bcrypt.hash("123456", 10);

  // 如果管理员账号已存在则更新，否则创建一条新记录。
  const user = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {
      name: "Admin",
      passwordHash,
    },
    create: {
      email: "admin@example.com",
      name: "Admin",
      passwordHash,
    },
  });

  // 为管理员准备一条默认的邮箱授权记录。
  await prisma.mailAccountAuth.upsert({
    where: { userId: user.id },
    update: {
      email: "123456@qq.com",
      authCode: "QQ_IMAP_DEMO_CODE",
      authorized: true,
      status: MailAuthStatus.ACTIVE,
      lastSyncedAt: new Date("2026-04-08T10:00:00.000Z"),
    },
    create: {
      userId: user.id,
      email: "123456@qq.com",
      authCode: "QQ_IMAP_DEMO_CODE",
      authorized: true,
      status: MailAuthStatus.ACTIVE,
      lastSyncedAt: new Date("2026-04-08T10:00:00.000Z"),
    },
  });

  // 先清空旧报表，确保每次 seed 后数据稳定一致。
  await prisma.report.deleteMany({
    where: { userId: user.id },
  });

  // 批量插入演示报表数据，方便前端直接看到完整界面效果。
  await prisma.report.createMany({
    data: [
      {
        userId: user.id,
        title: "2026-04-07 邮件分析",
        startDate: new Date("2026-04-07T00:00:00.000Z"),
        endDate: new Date("2026-04-07T23:59:59.000Z"),
        createdAt: new Date("2026-04-07T20:00:00.000Z"),
        status: ReportStatus.SUCCESS,
        emailCount: 25,
        summary: "今日邮件主要集中在项目协作、客户跟进和系统通知。",
      },
      {
        userId: user.id,
        title: "2026-04-06 邮件分析",
        startDate: new Date("2026-04-06T00:00:00.000Z"),
        endDate: new Date("2026-04-06T23:59:59.000Z"),
        createdAt: new Date("2026-04-06T19:20:00.000Z"),
        status: ReportStatus.SUCCESS,
        emailCount: 42,
        summary: "邮件主题偏向需求确认、财务对账和内部审批流。",
      },
      {
        userId: user.id,
        title: "2026-04-05 邮件分析",
        startDate: new Date("2026-04-05T00:00:00.000Z"),
        endDate: new Date("2026-04-05T23:59:59.000Z"),
        createdAt: new Date("2026-04-05T18:30:00.000Z"),
        status: ReportStatus.FAILED,
        emailCount: 0,
        summary: "本次分析失败，请重新发起报表任务。",
      },
    ],
  });
}

main()
  .then(async () => {
    // 正常结束时主动断开数据库连接。
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    // 失败时先输出错误，再安全断开连接并退出进程。
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

/**
 * Prisma 数据库客户端单例。
 * Prisma database client singleton.
 *
 * 它保证服务端代码在开发环境里复用一个 Prisma 实例，避免重复创建连接。
 * It ensures server code shares one Prisma client in development instead of creating many instances.
 */
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to initialize Prisma.");
}

// Prisma 7 改成通过 driver adapter 连接数据库，而不是在运行时直接从 schema 里读 url。
// Prisma 7 uses a driver adapter instead of reading the URL directly from the schema at runtime.
// 这里优先复用全局实例，避免开发环境热更新时重复创建数据库连接。
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  // 仅在开发环境把实例挂到全局，生产环境保持请求隔离。
  globalForPrisma.prisma = prisma;
}

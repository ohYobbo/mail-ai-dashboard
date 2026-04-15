/**
 * Prisma CLI 配置文件。
 * Prisma CLI configuration.
 *
 * 这里定义 schema、migrations、seed 命令，以及 Prisma CLI 使用的数据库连接串。
 * This file defines the schema path, migrations path, seed command, and CLI database URL.
 */
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "node prisma/seed.mjs",
  },
  datasource: {
    // Prisma CLI 优先使用 DIRECT_URL，避免在 Supabase pooler 上执行 schema 操作时出错。
    url: process.env["DIRECT_URL"] ?? process.env["DATABASE_URL"],
  },
});

/**
 * NextAuth 类型增强声明。
 * NextAuth type augmentation.
 *
 * 它告诉 TypeScript：我们在 session 和 JWT 上额外挂了 user id。
 * It teaches TypeScript about the extra user id we attach to the session and JWT payload.
 */
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      // 从数据库读取到的用户主键。
      id: string;
    } & DefaultSession["user"];
  }

  interface User {
    // 用户主键。
    id: string;
    // 用户登录邮箱。
    email: string;
    // 用户展示名称。
    name: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    // 用户主键，会被写入 JWT 的 subject。
    sub?: string;
    // 用户邮箱。
    email?: string;
    // 用户名称。
    name?: string;
  }
}

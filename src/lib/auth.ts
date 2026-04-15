/**
 * 统一认证配置。
 * Central authentication configuration.
 *
 * 这里集中配置 NextAuth、数据库账号校验逻辑以及受保护路由的守卫策略。
 * This file configures NextAuth, validates credentials against the database, and defines route guards.
 */
import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/server/db";

export const authSecret =
  process.env.NEXTAUTH_SECRET ?? "mail-ai-dashboard-dev-secret";

// 创建并导出整个项目复用的 NextAuth 能力。
export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: authSecret,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth: session, request: { nextUrl } }) {
      // 把守卫逻辑集中在这里，保证页面入口和 proxy 的行为一致。
      // Keep the guard logic in one place so both page entry and proxy checks behave consistently.
      const isLoggedIn = Boolean(session?.user);
      const pathname = nextUrl.pathname;
      const isProtectedRoute =
        pathname.startsWith("/dashboard") ||
        pathname.startsWith("/reports") ||
        pathname.startsWith("/mail-auth");

      if (pathname === "/") {
        // 访问根路径时，按登录状态分流到登录页或仪表盘。
        return Response.redirect(
          new URL(isLoggedIn ? "/dashboard" : "/login", nextUrl),
        );
      }

      if (pathname.startsWith("/login") && isLoggedIn) {
        // 已登录用户不需要再次进入登录页。
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      if (isProtectedRoute) {
        // 受保护路由只有在已登录时才允许继续访问。
        return isLoggedIn;
      }

      return true;
    },
    jwt({ token, user }) {
      // 把最小用户身份信息放进 JWT，后续 session 回调就能低成本恢复用户对象。
      // Persist the minimal user identity in the JWT so the session callback can rebuild it cheaply.
      if (user) {
        // 首次登录成功时把数据库中的用户主键和基础资料写进 token。
        token.sub = user.id;
        token.email = user.email;
        token.name = user.name;
      }

      return token;
    },
    session({ session, token }) {
      // 把 user id 暴露到客户端 session，方便界面和接口使用稳定主键。
      // Expose the user id to the client so API calls and UI can rely on a stable primary key.
      if (session.user) {
        // 再从 token 中恢复到前端可用的 session.user 结构。
        session.user.id = token.sub as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
      }

      return session;
    },
  },
  providers: [
    Credentials({
      credentials: {
        username: { label: "用户名", type: "text" },
        password: { label: "密码", type: "password" },
      },
      async authorize(credentials) {
        // 当前凭证登录走应用数据库校验，而不是写死测试账号。
        // Credentials login uses the app database instead of hard-coded test users.
        const username = credentials?.username;
        const password = credentials?.password;

        if (typeof username !== "string" || typeof password !== "string") {
          // 参数不完整时直接拒绝登录。
          return null;
        }

        // 按邮箱查找系统中的真实用户。
        const user = await prisma.user.findUnique({
          where: { email: username },
        });

        if (!user) {
          // 查不到用户时不暴露细节，统一返回失败。
          return null;
        }

        // 使用哈希比对用户输入密码和数据库密码摘要。
        const isValid = await bcrypt.compare(password, user.passwordHash);

        if (!isValid) {
          return null;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
        };
      },
    }),
  ],
});

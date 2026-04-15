/**
 * 路由保护用的请求代理。
 * Request proxy for route protection.
 *
 * 它会在受保护页面渲染前把鉴权判断委托给 NextAuth。
 * It delegates auth checks to NextAuth before protected pages are rendered.
 */
export { auth as proxy } from "@/lib/auth";

export const config = {
  matcher: ["/", "/login", "/dashboard/:path*", "/reports/:path*", "/mail-auth/:path*"],
};

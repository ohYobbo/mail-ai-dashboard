# mail-ai-dashboard

邮件 AI 分析平台前端 MVP，基于 Next.js App Router、TypeScript、Tailwind CSS 4、Ant Design 6、NextAuth.js、React Query、Prisma 和 Supabase Postgres 实现。

## 安装依赖

```bash
npm install
```

## 启动项目

```bash
npm run dev
```

默认访问地址：

```bash
http://localhost:3000
```

## 测试账号

- 用户名：`admin@example.com`
- 密码：`123456`

## 环境变量

项目根目录需要 `.env`，至少包含：

```env
DATABASE_URL="你的 Supabase Session Pooler 连接串"
DIRECT_URL="你的 Supabase Direct Connection 或当前可用连接串"
NEXTAUTH_SECRET="dev-secret"
```

## 已实现页面

- `/login` 登录页
- `/dashboard` 仪表盘概览页
- `/reports` 分析报表列表页
- `/mail-auth` QQ 邮箱授权页

## 功能说明

- 使用 NextAuth Credentials Provider 实现基础登录
- 通过 `proxy.ts` 对登录态进行路由保护
- 使用 React Query 管理 dashboard、邮箱授权和报表数据
- 使用 Prisma 访问 Supabase Postgres 中的真实数据
- 创建报表后会自动刷新列表和仪表盘概览

## 项目目录

```text
src/
  app/
    api/
      auth/[...nextauth]/route.ts
      dashboard/route.ts
      mail-auth/route.ts
      reports/route.ts
    dashboard/page.tsx
    login/page.tsx
    mail-auth/page.tsx
    reports/page.tsx
    layout.tsx
    page.tsx
  components/
    common/
    dashboard/
    layout/
    mail-auth/
    reports/
    providers.tsx
  hooks/
  lib/
    auth.ts
    request.ts
    utils.ts
  server/
    db.ts
    mail-ai.ts
  types/
    index.ts
  proxy.ts
prisma/
  schema.prisma
  seed.mjs
```

## 真实 API

- `GET /api/mail-auth`
- `POST /api/mail-auth`
- `GET /api/dashboard`
- `GET /api/reports`
- `POST /api/reports`

## 初始化数据库

首次接入 Supabase 后执行：

```bash
npm run db:push
npm run db:seed
```

然后再启动开发环境：

```bash
npm run dev
```

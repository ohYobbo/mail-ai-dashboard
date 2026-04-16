# Mail AI Dashboard

一个用于管理邮箱授权、查看同步概览、创建分析报告的内部控制台项目。当前版本基于 Next.js App Router，采用本地 `shadcn/ui` 风格组件实现 Cal 风格界面，不再依赖 `antd`。

## 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- NextAuth.js
- React Query
- Prisma 7
- Supabase Postgres
- Framer Motion
- Day.js

## 当前特性

- 登录页与控制台页面采用统一的 Cal 风格视觉语言
- 支持邮箱授权信息管理
- 支持查看仪表盘概览数据
- 支持报告列表查看与新建报告
- 使用本地 UI 组件替代 `antd`
- 使用 Toast、Dialog、Date Picker、Table 等基础组件支撑页面交互

## 目录结构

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
    globals.css
    layout.tsx
    page.tsx
  components/
    common/
    dashboard/
    layout/
    mail-auth/
    reports/
    ui/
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
prisma/
  schema.prisma
  seed.mjs
```

## 环境变量

在项目根目录创建 `.env`：

```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
NEXTAUTH_SECRET="dev-secret"
```

说明：

- `DATABASE_URL` 用于应用运行时连接数据库
- `DIRECT_URL` 用于 Prisma CLI 直连数据库执行 schema / seed 操作
- `NEXTAUTH_SECRET` 用于 NextAuth 会话加密

## 安装与启动

安装依赖：

```bash
npm install
```

初始化数据库：

```bash
npm run setup
```

本地开发：

```bash
npm run dev
```

默认访问地址：

```text
http://localhost:3000
```

## 常用命令

```bash
npm run dev
npm run lint
npm run build
npm run db:push
npm run db:migrate
npm run db:migrate:deploy
npm run db:status
npm run db:seed
```

## 演示账号

如果已执行 seed，可使用以下账号登录：

- 邮箱：`admin@example.com`
- 密码：`123456`

## 页面路由

- `/login`
- `/dashboard`
- `/reports`
- `/mail-auth`

## API

- `GET /api/dashboard`
- `GET /api/mail-auth`
- `POST /api/mail-auth`
- `GET /api/reports`
- `POST /api/reports`

## UI 说明

项目当前的 UI 基础组件位于 `src/components/ui/`，包含：

- `button`
- `card`
- `input`
- `badge`
- `alert`
- `avatar`
- `dialog`
- `date-picker`
- `table`
- `toast`

这些组件与页面样式一起构成当前控制台的统一设计语言。

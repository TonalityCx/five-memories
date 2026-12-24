# 我好像在哪见过你 · 五排数字纪念馆

日系极简艺术杂志风的五排纪念馆。Vue 3 + TypeScript + Vite + Vue Router + Pinia + SCSS。

## 本地开发

使用 Node.js 22 或 24 LTS（现有的 Node 14 仅可用于静态预览）。

```sh
npm install
npm run dev
npm run typecheck
npm run build
```

已构建的网站使用 `npm run preview:local` 在 `http://127.0.0.1:4173` 查看，不依赖 Sites 域名。

## 工程目录

- `src/assets`：现有群像、肖像、武器插画和海报。
- `src/components`：成员卡片、武器卡片、画廊及详情弹窗。
- `src/views`：保留原来的单页视觉布局。
- `src/router`：可直接访问的区块路由（Hash 模式）。
- `src/stores`：收藏筛选状态。
- `src/data`：已确认的成员与作品资料，后续可迁移至 Supabase。
- `src/styles`：保留原本的视觉规则及样式变量。
- `dist`：构建后的静态部署产物。

当前暂不接入数据库和账号系统。仓库与 GitHub Pages 站点公开；后续接入 Supabase 时应通过 Auth、RLS 和私有存储保护私人数据。

## 自动部署

向 `main` 推送代码后，GitHub Actions 使用 Node.js 22、`npm ci` 和 `npm run build` 构建项目，并将 `dist` 发布到 GitHub Pages。

# 《我好像在哪见过你》五排数字纪念馆 — 项目交接文档

> 核对日期：2026-12-24。当前工程版本 2.0.0。本文用于后续开发接手，不代表未实现的功能已经上线。

## 1. 项目简介与方向

这是一个以《无畏契约》国服固定五排朋友为核心的数字纪念馆。名字来自五人游戏昵称共同的歌曲主题。网站呈现朋友关系、玩家档案、皮肤收藏和同人艺术作品，而非电竞战绩查询站。

核心视觉：日系怀旧手绘插画 × 极简艺术杂志 × 青春动画电影；暖米白底、低饱和烟紫与灰蓝、纸面颗粒、自然线稿、留白和衬线标题。现有风格得到用户认可。后续功能升级默认维持现有审美，不擅自切换画风、重做首页或采用电竞 HUD、霓虹风，不使用真人照片或未经确认的战绩。

## 2. 项目地址和部署

- GitHub：[TonalityCx/five-memories](https://github.com/TonalityCx/five-memories)，main 分支，公开前端源码。
- GitHub Pages：[在线纪念馆](https://tonalitycx.github.io/five-memories/)。
- GitHub Actions：.github/workflows/deploy.yml；main 分支 push 或手动触发，Node 22、npm ci、npm run build、上传 dist、发布 Pages。
- 旧 Sites 版本不再作为主要部署目标；用户暂不考虑阿里云、购买域名。
- 免费静态部署优先维持 GitHub Pages，国内可访问性可能因网络环境变化，不能保证。前端公开不等于私人档案必须公开。未来如需私人功能，使用独立访问控制，不将私人数据硬编码进构建产物。
- 已有本地工作目录曾迁移到 E 盘；交接时该目录无 .git，且缺少远程新增的 docs、.agents、AGENTS.md 和工作流。应先核对并同步，而非假设本地已跟踪远程。保留本地未提交的修改，不覆盖、不删除原目录。

## 3. 技术栈与运行

| 技术 | 当前 package.json 版本范围 |
| --- | --- |
| Vue | ^3.5.0 |
| TypeScript | ~5.8.3 |
| Vite | ^6.0.0 |
| Vue Router | ^4.5.0 |
| Pinia | ^3.0.0 |
| Sass / SCSS | ^1.85.0 |
| vue-tsc | ^2.2.0 |

Node.js 建议使用 22 LTS（或符合依赖要求的 24 LTS）；package.json engines 为 >=20.19.0。交接核对时本机 Node 为 20.12.2，低于要求，先切换版本，不假设构建成功。

```powershell
node -v
npm -v
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

开发服务默认 5173，strictPort: true，host: true（局域网可访问）；构建输出 dist。已生成的 dist 可通过 npm run preview:local 查看（127.0.0.1:4173），不等同于重新构建。使用 npm/package-lock.json 作为 CI 基准，不同时混用 pnpm 锁文件。Vite base 为 './'，Router 采用 Hash 模式，支持静态子路径部署、不依赖后端路由重写。

## 4. 工程目录

```text
five-memories/
├── AGENTS.md
├── .agents/skills/five-memories-art/SKILL.md
├── .github/workflows/deploy.yml
├── docs/
│   ├── ART_DIRECTION.md
│   ├── ASSET_WORKFLOW.md
│   └── HANDOVER.md
├── scripts/preview-local.cjs
├── src/
│   ├── assets/          # 六张现有 PNG 插画和海报
│   ├── components/      # 卡片、视觉组件、详情弹窗
│   ├── data/archive.ts  # 已确认成员、武器集合、艺术画廊
│   ├── router/index.ts  # Hash 路由 /、/members、/collection、/gallery
│   ├── stores/archive.ts
│   ├── styles/
│   │   ├── base.scss
│   │   └── illustrations.scss
│   ├── views/HomeView.vue
│   ├── App.vue
│   └── main.ts
├── package.json
├── package-lock.json
├── vite.config.ts
└── tsconfig.json
```

dist、node_modules 等生成文件不应纳入源码提交。

## 5. 已实现功能与数据

| 模块 | 现状 |
| --- | --- |
| 首页 | 五人天台群像、导航、原有单页艺术杂志布局 |
| 五人档案 | 人物卡片、详情、已确认成员数据 |
| 武器收藏 | 两款已确认枪皮、筛选和详情 |
| 艺术画廊 | V1/V2 海报、详情及现有作品链接与下载 |
| 路由 | Hash 路由链接对应单页区块 |
| 状态 | Pinia 管理收藏筛选 |
| 后端 | 尚无数据库、账号、管理员或在线内容编辑功能 |

固定五人排列与现有数据源严格一致：

| 顺序 | 特工 | 昵称 |
| --- | --- | --- |
| 1 | 芮娜（Reyna） | 所以到哪里都像快乐被燃起 |
| 2 | 不死鸟（Phoenix） | 就好像你曾在我隔壁的班级 |
| 3 | 壹决（Iso） | 人们把难言的爱都埋入土壤里 |
| 4 | 贤者（Sage） | 袖手旁观着别人尽力撇清自己 |
| 5 | 捷风（Jett） | 我听见了你的声音 |

贤者对应的已确认收藏：显卡狂徒（RGX 11z Pro / Vandal）、侦察幻影（Recon / Phantom）。其他成员收藏、刀皮、段位与战绩等不擅自填补。个人名片常用特工与五排合影所选特工可以不同，以用户确认的具体用途为准。已有数据详见 src/data/archive.ts，不复制或新增个人隐私。

## 6. 美术规范、资产和 Skill

必须先阅读：

- [美术规范 ART_DIRECTION.md](ART_DIRECTION.md)
- [素材流程 ASSET_WORKFLOW.md](ASSET_WORKFLOW.md)
- [项目素材 Skill](../.agents/skills/five-memories-art/SKILL.md)
- [项目协作规范 AGENTS.md](../AGENTS.md)

画风锚点：src/assets/hero-art.png（全局）、portraits-art.png（人物五格拼图）、weapons-art.png（武器两格拼图）、v2.png（海报参考）、v1.png 与 hero.png（历史素材）。已确认实际 UI 主色 --paper #f4efe7、--ink #383139、--muted #74696e、--line #d6ccc5、--plum #675569。

未来新增素材默认使用本项目现有插画作为图像参考，不检索外部图片，不复制官方游戏资产；记录参考、提示词、输出尺寸和验收结果。特工、枪皮、刀皮、海报、壁纸均可新增，但不自动代表新队员或现有队员拥有该皮肤。

项目级 Skill 名称：five-memories-art（可直接指定文件或使用 $five-memories-art）。先输出候选图，再按用户要求接入网站。不能访问参考图、生成工具或无法保证一致性时如实说明。当前已建立规则，尚未以新图实测生成效果。

注意：现有肖像与枪皮使用 CSS 拼图裁切。新增独立图像应向后兼容，而非直接打破旧图裁切。原图保留，未来按类别建立 assets/agents、weapons、melee、posters、scenes，使用英文短名和版本号。

## 7. 建议版本规划（待用户确认；均非当前已实现）

| 版本 | 方向 | 验收重点 |
| --- | --- | --- |
| 2.0 | 已完成：Vue 工程化、静态部署、四个基础模块 | 保留既有视觉、静态可运行 |
| 2.1 | 素材及数据扩展：独立特工/枪皮/近战图片、可扩展类型、图片版本与统一画廊 | 不改变五人阵容；新增资料由用户确认；桌面/移动端裁切正确 |
| 2.2 | 体验优化：收藏分类、搜索、详情预览、下载、图像按需加载、响应式和无障碍完善 | 功能克制；改善加载与操作；避免大型冗余依赖 |
| 3.0 | 可选：记忆时间线、活动与作品档案；如需多人在线管理，再接入 Supabase | 先明确数据模型、可见范围与权限；不强制后端；迁移保留原本数据和链接 |
| 3.1 | 可选：精简后台、成员协作、素材上传和内容审核 | Auth、RLS、私有存储；不公开密钥；管理员功能明确权限边界 |
| 4.0 | 可选：互动纪念馆、赛季回忆或周年特别页 | 以真实纪念内容为核心，不做普通战绩工具 |

优先让 2.1 仍是轻量静态站点，减少维护成本。3.0 是否使用 Supabase 由用户在需求明确后决定；GitHub Pages 可作为静态前端，后端服务可独立接入，但不能在 Pages 运行服务端业务。前端不嵌入管理密钥，不承诺后端永远免费或国内网络稳定。

## 8. 下一阶段工作方式

1. 确认本地项目与远程 main 的差异，以及 Node 版本。
2. 同步仓库文档和 CI 配置；先保护本地改动。
3. 阅读 AGENTS.md 与美术规范，再提出 2.1 最小实施方案。
4. 每次只做当前确认的需求，不顺带重构现有布局、改配色或替换已发布插画。
5. 更新数据类型及组件保持兼容性；生成图片时依据 Skill 并列参考验收。
6. 涉及代码的改动运行 npm run typecheck 和 npm run build；验证响应式、详情、路由、下载及部署兼容性。
7. 检查 git status 和差异，遵循用户的提交、推送及发布要求；当前仓库 main 会触发自动部署，不能把 main 当作未发布草稿分支。

## 9. 建议新会话启动提示词

> 请接手我的《我好像在哪见过你》五排数字纪念馆项目。先检查当前目录与 Git 状态，阅读 README.md、docs/HANDOVER.md、AGENTS.md、docs/ART_DIRECTION.md、docs/ASSET_WORKFLOW.md 及 .agents/skills/five-memories-art/SKILL.md，核对现有实现、远程同步情况和 Node 版本。保持当前日系暖米白极简艺术杂志风格、固定五人阵容、已有素材以及免费静态部署兼容性。不要编造成员信息，不使用外部素材，不擅自接入数据库、重构界面、覆盖资源或发布。请先总结目前状态并给出 2.1 的开发计划，待我确认后实施。

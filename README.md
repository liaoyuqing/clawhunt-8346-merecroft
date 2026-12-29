# Merecroft Language School · Visual Coding 企业官网题包（中等）

一套完整的「企业官网 · Visual Coding 网站开发 · 中等」题目包：虚构成人英语学校 **Merecroft Language School** 的官网。四部分——原始需求（三版演进）、输入素材、参考成品（可运行代码 + 构建说明）、验收 rubric（15 条可判定条件）——都在本仓库。

## 目录

| 路径 | 内容 |
| --- | --- |
| `brief/requirement-v1.md` | 第 1 轮委托：四页骨架、文案与视觉参考 |
| `brief/requirement-v2.md` | 第 2 轮：技术栈定稿（Vite + Backbone.js 1.6 + TypeScript）、6 题分级测试、评分、逐题回顾、localStorage |
| `brief/requirement-v3.md` | 第 3 轮：1440/820/390 响应式、无障碍、性能预算、自动化 rubric |
| `assets/questions.json` | 6 道分级测试题（每题 4 选项、正确答案、解析） |
| `assets/levels.json` | 分数段 → 等级 → 推荐课程（0–2 A1 / 3–4 A2 / 5 B1 / 6 B2） |
| `assets/courses.json` | 4 门课程（周数、学费、上课时段、简介、学习重点） |
| `assets/faq.json` | 到访页 3 条 FAQ |
| `assets/design-tokens.json` | 色板、字体栈、间距、圆角、焦点环、断点 |
| `assets/site-copy.md` | 全站逐字文案（含所有按钮 / 提示 / 结果文案） |
| `assets/images/reference-home-{1440,820,390}.svg` | 自绘首页参考图三档（桌面 / 平板 / 移动） |
| `assets/brand/logo.svg`、`favicon.svg` | 自绘校徽字标与站点图标 |
| `reference/` | 参考成品：可运行源码、41 个单元测试、15 条自动 rubric、Lighthouse 检查 |
| `rubric/rubric.md`、`rubric/checks.json` | 验收 rubric：视觉 5 / 功能 5 / 定量 5，逐条是/否可判定 |
| `docs/checks/` | 实跑证据：rubric 结果与状态日志、截图、Lighthouse 报告、构建日志、bundle 预算 |
| `PROVENANCE.md` | 逐文件来源、作者、许可证与「允许训练与改写」声明 |
| `VERIFY.md` | 干净环境实跑记录（命令、退出码、实测数值） |

## 快速开始（参考成品）

环境：Node.js >= 22.19（`node -v`），npm 11；Linux / macOS / Windows 均可。

```bash
cd reference
npm ci
npm run dev        # 本地开发服务器（Vite 打印本地地址）
npm run build      # tsc --noEmit && vite build → dist/
npm run preview    # 预览 dist/（Vite 打印预览地址）
npm test           # vitest run：3 个测试文件、41 个用例
npm run typecheck  # tsc --noEmit
npm run rubric     # 15 条自动验收（Playwright + Lighthouse），写入 ../docs/checks/
npm run lighthouse # 仅运行 Lighthouse 移动性能检查
```

`npm run rubric` 的浏览器依赖：`playwright-core` 不自带浏览器。若本机已有 Playwright Chromium 缓存（`ms-playwright/chromium-*`）或设置了 `CHROME_PATH`，脚本会自动找到；否则先执行 `npx playwright-core install chromium`。Lighthouse 由 `chrome-launcher` 复用同一个 Chromium。

## 路由与页面

| 路由 | 页面 | 关键内容 |
| --- | --- | --- |
| `#/` | 首页 | 主视觉 h1「在 Merecroft，把英语学成日常。」、两个按钮、数据条、插画卡、四张课程概览卡、三条特色、行动区 |
| `#/courses` | 课程 | 四门课程完整卡（等级、名称、周数 · 学费、时段、简介、三条学习重点） |
| `#/test` | 分级测试 | 6 题一次一题；上一题 / 下一题；未选禁用并提示「请选择一个答案」；第 6 题「提交测试」；结果、等级、推荐课程、逐题回顾；`localStorage` 键 `merecroft-result`；刷新恢复「上次测试」；「重新测试」清空 |
| `#/visit` | 到访 | 地址、开放时间、试听预约、3 条 `<details>` FAQ |

## 数据与评分规则

- 题库、等级、课程、FAQ 的权威副本在 `assets/*.json`；参考成品在 `reference/src/data/` 放同名副本，单元测试 `tests/assets-sync.test.ts` 校验二者完全一致，设计令牌颜色也与 `tokens.css` 对齐。
- 评分：`score = 答对题数`；`0–2 → A1 Starter`、`3–4 → A2 Elementary`、`5 → B1 Intermediate`、`6 → B2 Upper Intermediate`；推荐课程由 `levels.json` 的 `courseId` 指向 `courses.json`。
- `merecroft-result` 的值为 `{ "score": 0-6, "level": "A1|A2|B1|B2", "answers": { "q1": "a", … } }`；损坏或不一致的存储值会被丢弃并按首次进入处理。
- 参考成品使用 Backbone.js 1.6 的 `Backbone.Router`（hash 路由）、`Backbone.View`（四页视图与测试视图）、`Backbone.Model`（`QuizModel` 状态机）；运行时依赖仅 backbone、jquery、underscore；不加载任何外部字体、统计或 CDN 资源。

## 验收 rubric（15 条）

- 视觉：V1 三档无横向滚动、V2 对比度 ≥ 4.5:1、V3 单 h1 且标题不跳级、V4 390×844 测试页同屏可读、V5 焦点环与键盘遍历。
- 功能：F1 未选拦截与提示、F2 前进/回退保留选项、F3 4/6 → A2 Elementary、F4 6/6 → B2 Upper Intermediate、F5 刷新恢复与重新测试清空。
- 定量：Q1 build 退出 0、Q2 四路由直接打开、Q3 控制台 0 error、Q4 Lighthouse 移动 Performance ≥ 90 / CLS < 0.1 / LCP < 2.5s、Q5 首屏 JS gzip ≤ 130 KB 且无其他框架运行时。

逐条定义、检查方式与预期结果见 `rubric/rubric.md` 与 `rubric/checks.json`；最近一次实跑结果见 `VERIFY.md` 与 `docs/checks/rubric-results.log`。

## 提交一份作品时

阅读 `brief/requirement-v1.md` → `v2.md` → `v3.md`，以 `assets/` 为输入，交付可运行站点；评审按 `rubric/` 的 15 条逐条判定。参考成品可直接作为对照实现；`docs/checks/` 中的截图与日志是参考成品的实跑证据，不是候选作品必须逐像素复刻的模板。

## 范围与不含项

- 不含后端接口、数据库、真实报名、支付、邮件发送或部署到客户域名；站点为纯静态构建产物。
- 不含真实学校、真实地址、真实电话、真实邮箱或真实学员信息；`mercroft.example` 为保留示例域。
- 不包含第三方素材或字体文件；npm 依赖按各自许可证经 `npm ci` 安装（见 `PROVENANCE.md`）。

## 许可

- 代码（`reference/` 下除文档外的源码、脚本、测试）：MIT，见 `LICENSE`。
- 素材与文档（`assets/`、`brief/`、`rubric/`、`docs/` 与各 Markdown）：CC0 1.0，见 `LICENSE-ASSETS` 与 `PROVENANCE.md`。

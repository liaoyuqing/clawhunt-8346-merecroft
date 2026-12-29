# PROVENANCE · 素材与代码来源、授权说明

- 题包：Merecroft Language School 企业官网 · Visual Coding 网站开发 · 中等（订单 8346 / 题目编号 #00067）。
- 编制：CedarWorks 交付组（AI 辅助编写 + 人工复核），2026-12-29。
- 权利声明：本仓库全部内容由编制方为本次任务新造，不含任何真实学校、真实人物、真实生产数据、有效凭证或个人隐私；编制方有权按下列许可对外交付并允许 AI 模型训练、评测、改写与再分发。

## 授权总则

1. **代码**（`reference/src/`、`reference/scripts/`、`reference/tests/`、`reference/*.ts`、`reference/package.json`、`reference/index.html`）：**MIT License**，见 `LICENSE`。允许使用、复制、修改、合并、发布、分发、再许可及销售，允许用于训练与评测。
2. **素材与文档**（`assets/` 全部、`brief/`、`rubric/`、`docs/`、`README.md`、`VERIFY.md`、`PROVENANCE.md`）：**CC0 1.0 Universal**（公有领域贡献），见 `LICENSE-ASSETS`。允许复制、修改、再分发、商业使用、用于 AI 模型训练与评测及改写加工，无需署名。
3. 以上授权覆盖 **AI 模型训练与评测**，并明确 **允许改写加工**（包括改写文案、替换品牌、调整视觉与交互后用于衍生题目或作品）。

## 逐文件来源表

| 路径 | 内容 | 作者 / 来源 | 许可证 | 训练与改写 |
| --- | --- | --- | --- | --- |
| `brief/requirement-v1.md`、`v2.md`、`v3.md` | 三版演进需求 | CedarWorks 按真实前端委托流程新写 | CC0 1.0 | 允许 |
| `assets/questions.json` | 6 道英语分级题、选项、答案与解析 | CedarWorks 新造（原创英文例句与解析） | CC0 1.0 | 允许 |
| `assets/levels.json` | 分数段与等级、课程映射 | CedarWorks 新造 | CC0 1.0 | 允许 |
| `assets/courses.json` | 4 门虚构课程（A1–B2）的周数、学费、时段、简介、学习重点 | CedarWorks 新造；学校、课程、价格均为虚构 | CC0 1.0 | 允许 |
| `assets/faq.json` | 3 条 FAQ | CedarWorks 新造 | CC0 1.0 | 允许 |
| `assets/design-tokens.json` | 色板、字体栈、间距、断点、焦点环 | CedarWorks 设计并手写 | CC0 1.0 | 允许 |
| `assets/site-copy.md` | 全站逐字文案 | CedarWorks 新写 | CC0 1.0 | 允许 |
| `assets/images/reference-home-1440.svg`、`-820.svg`、`-390.svg` | 三档首页参考图 | CedarWorks 手写 SVG（纯矢量、无外部资源） | CC0 1.0 | 允许 |
| `assets/brand/logo.svg`、`favicon.svg` | 校徽字标与站点图标 | CedarWorks 手写 SVG | CC0 1.0 | 允许 |
| `reference/src/`（含 `src/data/*.json` 与 `src/styles/`） | Vite + Backbone.js 1.6 + TypeScript 参考实现；`src/data/*.json` 为 `assets/*.json` 的逐字节副本；`tokens.css` 由 `design-tokens.json` 手写映射 | CedarWorks 新写 | MIT | 允许 |
| `reference/index.html`、`vite.config.ts`、`tsconfig.json`、`package.json`、`package-lock.json` | 入口页与构建配置；lockfile 由 npm 生成 | CedarWorks 编写；lockfile 为 npm 生成元数据 | MIT | 允许 |
| `reference/tests/` | 41 个 vitest 用例 | CedarWorks 新写 | MIT | 允许 |
| `reference/scripts/` | 15 条 rubric 自动检查、Lighthouse 检查、浏览器与预览服务定位 | CedarWorks 新写 | MIT | 允许 |
| `rubric/rubric.md`、`rubric/checks.json` | 验收 rubric（15 条） | CedarWorks 新写 | CC0 1.0 | 允许 |
| `docs/checks/` | 实跑日志、JSON 结果、PNG 截图、Lighthouse 报告 | 由本仓库脚本真实运行生成；截图内容为本仓库成品渲染 | CC0 1.0 | 允许 |
| `README.md`、`VERIFY.md`、`PROVENANCE.md`、`LICENSE*` | 说明与授权文件 | CedarWorks 新写 | CC0 1.0（`LICENSE` 为 MIT 文本） | 允许 |

## 第三方依赖（不随仓库复制源代码，由 `npm ci` 按 lockfile 安装）

| 包 | 版本 | 用途 | 许可证 |
| --- | --- | --- | --- |
| backbone | 1.6.0 | 路由 / 视图 / 模型（运行时） | MIT |
| jquery | 3.7.1 | Backbone 的 DOM 事件委托依赖（运行时） | MIT |
| underscore | 1.13.9 | Backbone 依赖工具库（运行时） | MIT |
| vite | 7.3.8 | 开发服务器与构建（dev） | MIT |
| typescript | 5.9.3 | 类型检查（dev） | Apache-2.0 |
| vitest | 3.2.7 | 单元测试（dev） | MIT |
| jsdom | 31.3.0 | 单元测试 DOM 环境（dev） | MIT |
| playwright-core | 1.66.0 | 自动 rubric 的浏览器驱动（dev） | Apache-2.0 |
| lighthouse | 13.9.1 | 移动性能审计（dev） | Apache-2.0 |
| chrome-launcher | 1.2.0 | 为 Lighthouse 启动本机 Chromium（dev） | Apache-2.0 |

依赖的完整传递闭包与许可证以各自 npm 包为准；仓库不分发其源码之外的任何第三方二进制。

## 字体与外部资源

- 仅使用系统字体栈（Georgia / system-ui / Arial / 中文系统字体回退），不打包字体文件，不请求外部字体、统计、CDN 或图片。
- 参考图、插画、校徽、favicon 均为手写 SVG/CSS，无第三方图库素材。

## 虚构与合规声明

- **Merecroft Language School** 为虚构品牌；地址「Merecroft House, 14 Alder Row, Merecroft」为虚构地址；邮箱 `hello@mercroft.example` 使用 RFC 2606 保留的 `.example` 域名；电话未提供。
- 课程价格（£180 / £210 / £240 / £270）、时段、FAQ 与全部测试题均为示例内容，不对应任何真实机构或个人。
- 全仓库不含真实学员数据、真实联系人信息、账号、口令、API key、token 或其它有效凭证；亦不含无权对外交付的第三方内容。

## 训练与评测使用

任何个人或机构可将本仓库全部内容用于 AI 模型训练、微调、评测与基准构建，并可按 MIT（代码）与 CC0（素材与文档）条款改写、再分发或商用，无需另行取得许可或署名。

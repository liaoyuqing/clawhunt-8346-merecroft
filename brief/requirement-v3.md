# 原始需求 · v3（2026-11-16）

> 客户：Merecroft Language School 市场负责人（虚构）
> 主题：三档响应式、无障碍、性能预算与验收 rubric

## 背景

测试页上线内测后收到两类反馈：一是手机（390px）上选项与按钮挤在一起，四是键盘用户看不清焦点；二是市场部希望把页面质量做成可自动验收的清单。请在 v2 基础上完成本轮。

## 本轮要求

### 1. 响应式（1440 / 820 / 390）

- 1440、820、390 三档宽度下，四个页面均不得出现横向滚动条（`scrollWidth <= innerWidth`）。
- 390×844 视口打开分级测试页时，进度、题干与 4 个选项必须同屏可读（均在视口内、字号不小于 16px），不依赖横向滚动。
- 首页在 820 档把四张课程卡排成两列两行；390 档单列；版式参照三张参考图。

### 2. 无障碍

- 所有正文文本与背景的对比度 ≥ 4.5:1（含按钮、标签、提示与页脚文字）。
- 每个页面恰有一个 `h1`，标题层级不跳级（`h1 → h2 → h3`，不出现 `h1 → h3`）。
- 键盘焦点环可见：`:focus-visible` 时 outline 宽度 ≥ 2px；Tab 可遍历导航、选项与按钮，方向键可切换选项。
- 每页提供「跳到主要内容」跳过链接；页头、导航、主内容、页脚使用语义化地标；当前导航项 `aria-current="page"`；测试进度条使用 `role="progressbar"` 并带 `aria-valuenow`。
- 页面语言 `lang="zh-CN"`；测试题使用 `fieldset`/`legend` 或等效可访问名称。

### 3. 性能预算

- `npm run build` 退出码 0。
- 四个 hash 路由直接打开均能渲染对应页面；浏览器控制台 0 条 error。
- Lighthouse 移动模拟：Performance ≥ 90，CLS < 0.1，LCP < 2.5 s。
- 首屏 JS（入口与预加载模块）gzip 后合计 ≤ 130 KB；构建产物不出现 react、vue、svelte、astro、solid、lit、preact、alpine、mithril、angular、qwik、ember、aurelia 运行时。

### 4. 验收 rubric 与自动化

- rubric 共 15 条：视觉 5 条、功能 5 条、定量 5 条；每条为可判定「是/否」的条件，配检查方式与预期结果。
- `checks.json` 的每条检查可由 `npm run rubric` 逐条执行，输出 PASS/FAIL 与失败原因，并把结果写入 `docs/checks/rubric-results.json` 与 `docs/checks/rubric-results.log`。
- 截图与状态日志写入 `docs/checks/`（首页 1440/820/390、课程、测试初始、测试结果、到访），并生成 `docs/checks/ac-states.log`。
- `VERIFY.md` 记录实跑命令、退出码、实测数值与证据路径。

## 交付清单

- `reference/`：可运行源码（`npm ci` → `npm run build` → `npm test` → `npm run rubric`）。
- `rubric/rubric.md` 与 `rubric/checks.json`（15 条，含检查命令与预期输出）。
- `VERIFY.md`、`README.md`、`PROVENANCE.md`。
- 不得包含真实学校、真实人物、真实地址、真实邮箱、有效凭证或个人隐私数据。

## 验收（本轮）

- [ ] 三档无横向滚动；390 档测试页进度、题干与 4 个选项同屏可读。
- [ ] 对比度、单一 h1、标题层级、焦点环与键盘遍历全部通过。
- [ ] 构建、四条路由直开、控制台 0 error、Lighthouse 指标、JS 体积与框架排查全部通过。
- [ ] 15 条 rubric 逐条可判定并可由脚本复跑，附截图与日志。

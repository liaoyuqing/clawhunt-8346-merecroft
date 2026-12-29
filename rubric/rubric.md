# 验收 rubric · Merecroft Language School 企业官网

本 rubric 用于验收「企业官网 · Visual Coding · 中等」题包对应的前端作品，共 **15 条**：视觉 5 条（V1–V5）、功能 5 条（F1–F5）、定量 5 条（Q1–Q5）。每条只有「是 / 否」两种判定：条件成立记 **PASS（是）**，不成立记 **FAIL（否）** 并写出失败原因。15 条全部 PASS 为通过。

- 机器可读定义：`rubric/checks.json`（与本文件逐条对应；含检查方式与预期值）。
- 自动执行：`cd reference && npm ci && npm run build && npm run rubric`，逐条输出 PASS/FAIL 与失败原因；结果写入 `docs/checks/rubric-results.json`、`docs/checks/rubric-results.log`、`docs/checks/ac-states.log`。
- 逐条证据与截图在 `docs/checks/`。
- 环境：Node >= 22.19、Chromium（Playwright 缓存或 `CHROME_PATH`）；Lighthouse 13 已列入 devDependencies。

## 判定口径

1. **边界值**：对比度阈值 4.5:1（低于即否）；字号阈值 16px（含 16px 为是）；视口内判定允许 0.5px 的像素取整误差；JS 体积上限 130 KB = 133120 字节。
2. **「是」的证据**：每条自动检查在 `rubric-results.json` 中给出 `pass`、`actual`、`failure`、`evidence`；截图与状态日志文件名固定。Q4 的 Lighthouse 最多测 5 次并保留全部尝试（`lighthouse-attempts.json`），以 Performance 最高的一次判定。
3. **评审候选作品时**：把候选站点在 `reference/` 的位置替换后运行同一脚本（同一套路由 `#/`、`#/courses`、`#/test`、`#/visit` 与文案约定），或按每条「检查方式」在候选站点上手工/脚本重放相同断言；Q1–Q5 的构建命令以候选仓库的 `package.json` 为准。

## 一、视觉（5 条）

| ID | 可判定条件（是 / 否） | 检查方式 | 预期结果 | 证据 |
| --- | --- | --- | --- | --- |
| V1 | 1440、820、390 三档视口下，首页、课程、分级测试、到访四页均无横向滚动条（`scrollWidth <= clientWidth`），12 个页面×宽度组合全部成立。 | `npm run rubric` V1：Playwright 以 1440×900、820×1180、390×844 打开四条路由，读取 `scrollWidth`/`clientWidth`。 | 12 组合最大溢出 <= 0px。 | `docs/checks/layout-widths.json`、`home-1440/820/390.png`、`courses-1440.png`、`test-1440.png`、`test-390.png`、`visit-1440.png` |
| V2 | 四页全部可见正文文本（含按钮、标签、提示、页脚）与背景对比度 >= 4.5:1。 | `npm run rubric` V2：遍历可见文本节点，按 WCAG 相对亮度公式计算前景色与最近不透明背景色对比度。 | `issues=[]`，`checked > 0`。 | `docs/checks/contrast.json` |
| V3 | 每页恰有一个 `h1`，且标题层级不跳级（相邻标题级别递增不超过 1）。 | `npm run rubric` V3：收集 `main` 内可见 `h1–h6` 序列。 | 四页均 `h1=1`、`issues=[]`。 | `docs/checks/headings.json` |
| V4 | 390×844 视口打开分级测试页，进度「第 1 / 6 题」、题干与 4 个选项同屏可读：字号 >= 16px，且边界框全部位于视口内。 | `npm run rubric` V4：移动上下文（isMobile）读取进度、题干与 4 个选项的 `getBoundingClientRect` 与计算字号。 | 进度文本正确；题干与 4 个选项字号 >= 16px，`bottom <= 844`。 | `docs/checks/mobile-quiz.json`、`test-390-viewport.png` |
| V5 | 键盘焦点环可见（outline 宽度 >= 2px 且 style != none），Tab 可依次遍历跳过链接、品牌链接、4 个导航链接、第 1 题单选组与「下一题」按钮；方向键可切换选项。 | `npm run rubric` V5：真实按 Tab / ArrowDown / Tab，记录 `activeElement` 与 outline；方向键后须选中第 2 个选项，再按 Tab 到达 `.js-next`。 | 全部焦点元素有可见 outline；ArrowDown 后 value=b 且 checked=true；Tab 后焦点为「下一题」按钮。 | `docs/checks/keyboard-trail.json` |

## 二、功能（5 条）

| ID | 可判定条件（是 / 否） | 检查方式 | 预期结果 | 证据 |
| --- | --- | --- | --- | --- |
| F1 | 第 1 题未选时「下一题」禁用且显示「请选择一个答案」；对按钮执行 click 仍停在第 1 题、题干不变；选中任一项后提示隐藏、按钮可用。 | `npm run rubric` F1：读取 disabled 与提示可见性，模拟点击，再点选项 b。 | 未选时 next disabled=true、提示可见且文案准确；选中后 hint hidden=true、next disabled=false。 | `docs/checks/rubric-results.json` |
| F2 | Q1 选 b →「下一题」到第 2 / 6 题（Q2 无预选）→「上一题」回第 1 / 6 题，Q1 的 b 仍选中、提示隐藏、下一题可用。 | `npm run rubric` F2：按步骤点击并读取进度、checked、提示与按钮状态。 | 回到 Q1 后 `opt-q1-b` checked=true。 | `docs/checks/rubric-results.json` |
| F3 | 依次选 b、c、c、b、a、a 并提交：显示「答对 4 / 6 题」、A2 Elementary、推荐课程 A2 Elementary（12 周 · £210）；6 条回顾中正确 4 条、错误 2 条；`localStorage['merecroft-result']` 为 `{score:4, level:'A2', answers:{q1:'b',q2:'c',q3:'c',q4:'b',q5:'a',q6:'a'}}`。 | `npm run rubric` F3：走完 6 题并提交，读取结果区、回顾区与 localStorage。 | 分数/等级/课程/存储全部匹配；首次结果无「上次测试」徽标。 | `docs/checks/test-result-1440.png`、`rubric-results.json` |
| F4 | 依次选 b、c、c、b、b、b 并提交：显示「答对 6 / 6 题」、B2 Upper Intermediate、推荐课程 B2 Upper Intermediate（14 周 · £270）；6 条回顾全部「正确」；localStorage 为 `score:6, level:'B2'`。 | `npm run rubric` F4：走完 6 题并提交。 | 分数/等级/课程/存储全部匹配。 | `docs/checks/test-result-1440-b2.png`、`rubric-results.json` |
| F5 | 以 5/6 提交（B1 Intermediate）后 reload：直接显示结果并标注「上次测试」，仍为「答对 5 / 6 题」与 B1 Intermediate；点「重新测试」回到第 1 / 6 题、无选中项、提示可见、下一题禁用、`merecroft-result` 被删除、进度条 aria-valuenow=1。 | `npm run rubric` F5：提交 → `page.reload()` → 读结果 → 点 `.js-restart` → 读状态。 | 徽标=上次测试；重启后进度=第 1 / 6 题、checked=0、localStorage=null。 | `docs/checks/test-restored-1440.png`、`test-restarted-1440.png`、`rubric-results.json` |

## 三、定量（5 条）

| ID | 可判定条件（是 / 否） | 检查方式 | 预期结果 | 证据 |
| --- | --- | --- | --- | --- |
| Q1 | 在 `reference/` 执行 `npm run build`（`tsc --noEmit && vite build`）退出码 0，并产出 `dist/index.html`。 | `npm run rubric` 首先执行构建并记录退出码。 | exit=0；`dist/index.html` 存在。 | `docs/checks/build.log` |
| Q2 | 直接加载 `#/`、`#/courses`、`#/test`、`#/visit` 均渲染对应页面：`main[data-route]` 正确、`h1` 分别为「在 Merecroft，把英语学成日常。」「课程」「分级测试」「到访 Merecroft」、当前导航 `aria-current=page`、`title` 含 Merecroft Language School。 | `npm run rubric` Q2：每个路由新建独立页面直接 `goto`。 | 4 条路由全部通过。 | `docs/checks/rubric-results.json` |
| Q3 | 整个 rubric 流程（全部页面访问）浏览器控制台 error = 0、pageerror = 0、请求失败 = 0。 | `npm run rubric` 为每个页面挂 `console`/`pageerror`/`requestfailed` 监听并汇总。 | errors=0。 | `docs/checks/console-errors.log` |
| Q4 | Lighthouse（移动模拟，仅 performance 类别）对首页构建产物：Performance >= 90、CLS < 0.1、LCP < 2500ms。共享机器并发负载可能抬高瞬时 TBT，脚本最多测量 5 次（命中通过即停），取 Performance 最高的一次为实测值并保留全部尝试。 | `npm run rubric` Q4：`scripts/lighthouse-check.mjs` 以无头 Chromium 运行 Lighthouse 13；尝试记录写入 `lighthouse-attempts.json`。 | `performanceScore>=90`、`cls<0.1`、`lcpMs<2500`、`formFactor='mobile'`。 | `docs/checks/lighthouse-summary.json`、`lighthouse-attempts.json`、`lighthouse.report.json` |
| Q5 | `dist/index.html` 引用的首屏 JS（入口 + modulepreload）gzip 合计 <= 130 KB（133120 字节），且 `dist/assets/*.js` 不出现 react、vue、svelte、astro、solid-js、lit-element/lit-html、preact、alpine、mithril、angular、qwik、ember、aurelia 的运行时标识（按 `react-dom` / `__VUE__` / `createSignal(` / `Alpine.start` 等签名扫描，不把 CSS 值 `1px solid` 误判）；运行时依赖仅为 backbone、jquery、underscore。 | `npm run rubric` Q5：解析 HTML 引用，`zlib.gzipSync` 计算字节数；按运行时签名扫描产物 JS；检查 `package.json` dependencies。 | `gzipTotalBytes<=133120`；`frameworkMarkersFound=[]`。 | `docs/checks/bundle-budget.json` |

## 记分与使用

- 每条 1 分，共 15 分；PASS = 1，FAIL = 0。最低通过线：15 / 15。
- 单条判定必须写出可复核的实测值（如 `max(scrollWidth-clientWidth)=0px`、`Performance=100`、`gzip=xx KB`、`score=4`），不得只写「正常」。
- 自动检查与人工复核不一致时，以在干净环境重跑 `npm run rubric` 的实测输出为准。
- 自动检查覆盖不到的语义质量（文案是否自然、设计是否精致、代码可维护性）不在本 15 条 rubric 的计分范围内，由评审另行记录，不替代上述是/否判定。

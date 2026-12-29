# 原始需求 · v2（2026-11-09）

> 客户：Merecroft Language School 市场负责人（虚构）
> 主题：分级测试交互、评分与结果回顾；技术栈定稿

## 上轮反馈

四页骨架与课程信息已确认。市场部决定把「分级测试」做成真正能用的 6 题小测试，这是官网的核心转化入口。技术负责人已选定技术栈，请按下面约束实现。

## 技术栈与数据（定稿）

- 构建：**Vite**；框架：**Backbone.js 1.6**（必须实际使用 `Backbone.Router`、`Backbone.View`、`Backbone.Model`，不得引入 React、Vue、Svelte、Astro、Solid、Lit、Preact、Alpine、Mithril、Angular、Qwik、Ember、Aurelia）。
- 语言：**TypeScript**（`tsc --noEmit` 通过）。
- 路由：hash 路由，四个路由分别为 `#/`、`#/courses`、`#/test`、`#/visit`，可直接打开。
- 数据：页面从 `src/data/questions.json`、`levels.json`、`courses.json`、`faq.json` 读取，内容与 `assets/` 下同名文件一致，不把题目与课程硬编码进模板字符串。

## 分级测试规则

1. 题库见 `assets/questions.json`：6 题，每题 4 个选项（a–d）与 1 个正确答案、1 条解析；主题依次为名词辨析、一般过去时、现在完成时、between / among、第二条件句、被动语态。
2. 一次只显示 1 题与 4 个单选项；顶部显示进度「第 N / 6 题」（N 从 1 到 6）与进度条。
3. 按钮：「上一题」回到上一题并保留之前所有已选项；第 1 题时「上一题」禁用。
4. 当前题未选答案时，主按钮禁用并显示提示「请选择一个答案」；选了任意一项后提示消失、主按钮可用。
5. 第 1–5 题主按钮文案为「下一题」；第 6 题主按钮文案为「提交测试」。
6. 提交后给出：
   - 答对题数：「答对 X / 6 题」；
   - 建议等级：按 `assets/levels.json` 的分段——0–2 题 A1 Starter、3–4 题 A2 Elementary、5 题 B1 Intermediate、6 题 B2 Upper Intermediate；
   - 推荐课程：取该等级对应的课程卡（名称、`{weeks} 周 · £{price}`、上课时段、简介），附「查看课程详情」链接；
   - 逐题回顾：第 1–6 题逐条显示主题、题干、你的答案、正确答案、正确/错误标签与解析。
7. 提交时把结果写入 `localStorage` 键 **`merecroft-result`**，值为 JSON：`{ "score": 0-6, "level": "A1|A2|B1|B2", "answers": { "q1": "a", ... } }`。
8. 刷新页面后恢复上次结果：直接显示结果与逐题回顾，并标注「上次测试」。
9. 结果区提供「重新测试」：清空答题状态、结果与 `merecroft-result` 键，回到第 1 题。
10. `localStorage` 缺失、内容损坏或字段不合法时，安静地按首次进入处理，不报错。

## 文案（逐字，取自 assets/site-copy.md）

`第 {n} / 6 题`、`请选择一个答案`、`上一题`、`下一题`、`提交测试`、`答对 {score} / 6 题`、`建议等级`、`推荐课程`、`查看课程详情`、`逐题回顾`、`上次测试`、`重新测试`、`正确`、`错误`、`你的答案：`、`正确答案：`。

## 本轮交付与验收

- [ ] 六题流程可完整走通：一次一题、可前进后退且保留选项、未选不可前进。
- [ ] 4 题正确 → 显示「答对 4 / 6 题」、A2 Elementary、推荐 A2 Elementary（12 周 · £210）；6 题正确 → B2 Upper Intermediate（14 周 · £270）。
- [ ] 刷新后恢复结果并显示「上次测试」；「重新测试」后回到第 1 题且 localStorage 键被删除。
- [ ] 单元测试覆盖评分分段（0/1/2→A1、3/4→A2、5→B1、6→B2）与状态流转。
- [ ] `npm run build`、`npm test` 通过。

# Merecroft Language School · 站点文案（唯一文案源）

本文件是四页站点全部面向用户的文案来源；`reference/src/` 中的标题、按钮、提示与结果文案须与本文件逐字一致。

## 全局

- 品牌名：Merecroft Language School
- 简称：Merecroft
- 页面标题后缀：` · Merecroft Language School`
- 跳过链接：跳到主要内容
- 主导航：首页 / 课程 / 分级测试 / 到访
- 页脚：Merecroft Language School · 虚构示例品牌，仅用于前端课程与评测 · 地址：Merecroft House, 14 Alder Row, Merecroft · 邮箱：hello@mercroft.example

## 首页（#/）

- `<title>`：Merecroft Language School · 成人英语小班与分级测试
- 眉题：MERECROFT LANGUAGE SCHOOL · 成人英语小班
- h1：在 Merecroft，把英语学成日常。
- 导语：四个 CEFR 等级、14 周以内的系统课程，小班教学与 6 题分级测试，帮你从第一句问候走到自信表达。
- 主按钮：参加分级测试
- 次按钮：查看课程
- 数据条：4 个等级 / 6 道分级题 / 小班 8 人
- 插画卡标题：找到你的起点；说明：约 5 分钟，提交即得等级与推荐课程。
- 区块一 h2：课程概览；链接：查看全部课程
- 区块二 h2：为什么选择 Merecroft
  - h3 小班教学：每班最多 8 人，每位学员每节课都有开口练习与即时反馈。
  - h3 分级起步：先做 6 题分级测试，按建议等级进入最合适的课程。
  - h3 真实场景：围绕旅行、工作与日常交流设计任务，学完就能用。
- 区块三 h2：先测一测你的起点；说明：6 道单选题，约 5 分钟；提交后立即看到建议等级与推荐课程。；按钮：开始分级测试

## 课程页（#/courses）

- `<title>`：课程 · Merecroft Language School
- 眉题：COURSES
- h1：课程
- 导语：四门按 CEFR 等级划分的小班课程，每门课都有明确的周数、学费与固定上课时段。
- 区块 h2：四门课程
- 课程卡字段：等级、课程名、时长 `{weeks} 周`、学费 `£{price}`、上课时段、简介、学习重点（3 条）
- 区块提示：不确定选哪门？先做 6 题分级测试，按建议等级选课。；链接：开始分级测试

## 分级测试页（#/test）

- `<title>`：分级测试 · Merecroft Language School
- 眉题：PLACEMENT TEST
- h1：分级测试
- 导语：6 道单选题，约 5 分钟。提交后立即看到答对题数、建议等级与推荐课程。
- 答题进度：`第 {n} / 6 题`（例：第 3 / 6 题）；进度条 aria-label：答题进度
- 题干区块：主题标签（来自 questions.json 的 topic）与题干（prompt）
- 选项格式：`{A|B|C|D}. {选项文本}`，A–D 对应 key a–d 的大写
- 未作答提示：请选择一个答案
- 按钮：上一题 / 下一题；第 6 题的主按钮：提交测试
- 结果区 h2：测试结果；恢复自 localStorage 时徽标：上次测试
- 得分：`答对 {score} / 6 题`（例：答对 4 / 6 题）
- 等级标签：建议等级；等级名：取 levels.json 的 name（例：A2 Elementary）
- 推荐课程块 h3：推荐课程；卡内展示课程名、`{weeks} 周 · £{price}`、上课时段、简介；链接：查看课程详情
- 回顾区 h2：逐题回顾；每条格式：`第 {n} 题 · {topic}`，判定标签 正确 / 错误，行：`你的答案：{选项}`、`正确答案：{选项}`、解析（explanation）
- 结果区按钮：重新测试

## 到访页（#/visit）

- `<title>`：到访 · Merecroft Language School
- 眉题：VISIT
- h1：到访 Merecroft
- 导语：到校参观、试听一节小班课，或在前台完成纸笔分级测试。
- 地址区块 h2：地址；地址：Merecroft House, 14 Alder Row, Merecroft
- 开放时间区块 h2：开放时间；内容：周一至周五 09:00–19:30；周六 10:00–14:00；周日休息
- 试听预约区块 h2：试听预约；说明：发送邮件至 hello@mercroft.example，或到前台登记。请注明姓名、意向课程与可到访时间，我们会在一个工作日内回复确认。
- FAQ 区块 h2：常见问题；3 条问题与回答取自 faq.json，用 `<details>` / `<summary>` 折叠展示。

## 文案一致性规则

- 所有「」与反引号内的字符串为逐字文案，禁止改写标点、空格与全角/半角形式。
- 数字、课程名、价格、周数、时段只从 `assets/*.json` 读取，不在模板中硬编码。
- 界面不出现真实学校、真实地址、真实电话、真实邮箱或真实学员信息。

import { currencySymbol, courses, faqs, getCourse } from '../data';
import type { Course } from '../types';

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      default: return '&#39;';
    }
  });
}

export function formatMoney(price: number): string {
  return currencySymbol + String(price);
}

export function formatMeta(course: Course): string {
  return String(course.weeks) + ' 周 · ' + formatMoney(course.price);
}

const HERO_ART = [
  '<svg viewBox="0 0 420 330" role="img" aria-label="Merecroft 分级测试插画：字母 Aa 与问候气泡 Hello!">',
  '  <circle cx="180" cy="160" r="118" fill="#e8f0ea"></circle>',
  '  <circle cx="318" cy="72" r="36" fill="#f6e3d3"></circle>',
  '  <path d="M318 54c12 5 17 18 13 31-12-3-19-16-13-31z" fill="#1f5c4d" opacity="0.85"></path>',
  '  <text x="92" y="206" font-family="Georgia, \'Times New Roman\', serif" font-size="104" fill="#1f5c4d">Aa</text>',
  '  <rect x="238" y="176" width="140" height="48" rx="24" fill="#1f5c4d"></rect>',
  '  <text x="308" y="207" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-size="22" fill="#ffffff">Hello!</text>',
  '  <path d="M40 292h340" stroke="#ddd5c6" stroke-width="2" stroke-linecap="round"></path>',
  '</svg>'
].join('');

export function renderCourseCard(course: Course, options: { detailed?: boolean } = {}): string {
  const topics = options.detailed
    ? '<ul class="course-topics" aria-label="学习重点">' + course.topics.map((topic) => '<li>' + escapeHtml(topic) + '</li>').join('') + '</ul>'
    : '';
  return [
    '<li>',
    '  <article class="course-card' + (options.detailed ? ' course-full' : '') + '">',
    '    <span class="level-badge">' + escapeHtml(course.level) + '</span>',
    '    <h3>' + escapeHtml(course.name) + '</h3>',
    '    <p class="course-meta">' + escapeHtml(formatMeta(course)) + '</p>',
    '    <p class="course-schedule">' + escapeHtml(course.schedule) + '</p>',
    '    <p class="course-summary">' + escapeHtml(course.summary) + '</p>',
    topics,
    '  </article>',
    '</li>'
  ].join('');
}

export function renderHome(): string {
  const courseCards = courses.map((course) => renderCourseCard(course)).join('');
  return [
    '<div class="page home-page">',
    '  <div class="container">',
    '    <section class="hero" aria-labelledby="hero-title">',
    '      <div class="hero-copy">',
    '        <p class="eyebrow">MERECROFT LANGUAGE SCHOOL · 成人英语小班</p>',
    '        <h1 id="hero-title">在 Merecroft，把英语学成日常。</h1>',
    '        <p class="lead">四个 CEFR 等级、14 周以内的系统课程，小班教学与 6 题分级测试，帮你从第一句问候走到自信表达。</p>',
    '        <div class="btn-row">',
    '          <a class="btn btn-primary" href="#/test">参加分级测试</a>',
    '          <a class="btn btn-secondary" href="#/courses">查看课程</a>',
    '        </div>',
    '        <ul class="stats" aria-label="教学概况">',
    '          <li><span class="stat-num">4</span><span class="stat-label">个等级</span></li>',
    '          <li><span class="stat-num">6</span><span class="stat-label">道分级题</span></li>',
    '          <li><span class="stat-num">8</span><span class="stat-label">人小班</span></li>',
    '        </ul>',
    '        <p class="hero-note">约 5 分钟 · 提交即得等级与推荐课程</p>',
    '      </div>',
    '      <aside class="hero-art" aria-label="分级测试说明">',
    '        ' + HERO_ART,
    '        <div class="hero-art-caption">',
    '          <h2>找到你的起点</h2>',
    '          <p>约 5 分钟，提交即得等级与推荐课程。</p>',
    '        </div>',
    '      </aside>',
    '    </section>',
    '    <section class="section" aria-labelledby="courses-glance-title">',
    '      <div class="section-head">',
    '        <h2 id="courses-glance-title">课程概览</h2>',
    '        <a class="section-link" href="#/courses">查看全部课程 →</a>',
    '      </div>',
    '      <ul class="cards">' + courseCards + '</ul>',
    '    </section>',
    '    <section class="section" aria-labelledby="why-title">',
    '      <div class="section-head"><h2 id="why-title">为什么选择 Merecroft</h2></div>',
    '      <ul class="feature-grid">',
    '        <li class="feature"><h3>小班教学</h3><p>每班最多 8 人，每位学员每节课都有开口练习与即时反馈。</p></li>',
    '        <li class="feature"><h3>分级起步</h3><p>先做 6 题分级测试，按建议等级进入最合适的课程。</p></li>',
    '        <li class="feature"><h3>真实场景</h3><p>围绕旅行、工作与日常交流设计任务，学完就能用。</p></li>',
    '      </ul>',
    '    </section>',
    '    <section class="section" aria-labelledby="home-cta-title">',
    '      <div class="cta-band">',
    '        <div>',
    '          <h2 id="home-cta-title">先测一测你的起点</h2>',
    '          <p>6 道单选题，约 5 分钟；提交后立即看到建议等级与推荐课程。</p>',
    '        </div>',
    '        <a class="btn btn-primary" href="#/test">开始分级测试</a>',
    '      </div>',
    '    </section>',
    '  </div>',
    '</div>'
  ].join('\n');
}

export function renderCourses(): string {
  const courseCards = courses.map((course) => renderCourseCard(course, { detailed: true })).join('');
  return [
    '<div class="page courses-page">',
    '  <div class="container">',
    '    <header class="page-head">',
    '      <p class="eyebrow">COURSES</p>',
    '      <h1>课程</h1>',
    '      <p class="lead">四门按 CEFR 等级划分的小班课程，每门课都有明确的周数、学费与固定上课时段。</p>',
    '    </header>',
    '    <section aria-labelledby="courses-list-title">',
    '      <div class="section-head"><h2 id="courses-list-title">四门课程</h2></div>',
    '      <ul class="cards">' + courseCards + '</ul>',
    '    </section>',
    '    <section class="section" aria-labelledby="courses-cta-title">',
    '      <div class="cta-band">',
    '        <div>',
    '          <h2 id="courses-cta-title">不确定选哪门？</h2>',
    '          <p>先做 6 题分级测试，按建议等级选课。</p>',
    '        </div>',
    '        <a class="btn btn-primary" href="#/test">开始分级测试</a>',
    '      </div>',
    '    </section>',
    '  </div>',
    '</div>'
  ].join('\n');
}

export function renderVisit(): string {
  const faqItems = faqs.map((item) => [
    '<details>',
    '  <summary>' + escapeHtml(item.question) + '</summary>',
    '  <p>' + escapeHtml(item.answer) + '</p>',
    '</details>'
  ].join('\n')).join('\n');
  return [
    '<div class="page visit-page">',
    '  <div class="container">',
    '    <header class="page-head">',
    '      <p class="eyebrow">VISIT</p>',
    '      <h1>到访 Merecroft</h1>',
    '      <p class="lead">到校参观、试听一节小班课，或在前台完成纸笔分级测试。</p>',
    '    </header>',
    '    <div class="info-grid">',
    '      <section class="info-card" aria-labelledby="visit-address">',
    '        <h2 id="visit-address">地址</h2>',
    '        <p>Merecroft House, 14 Alder Row, Merecroft</p>',
    '      </section>',
    '      <section class="info-card" aria-labelledby="visit-hours">',
    '        <h2 id="visit-hours">开放时间</h2>',
    '        <ul class="hours-list">',
    '          <li>周一至周五 09:00–19:30</li>',
    '          <li>周六 10:00–14:00</li>',
    '          <li>周日休息</li>',
    '        </ul>',
    '      </section>',
    '      <section class="info-card" aria-labelledby="visit-trial">',
    '        <h2 id="visit-trial">试听预约</h2>',
    '        <p>发送邮件至 <a href="mailto:hello@mercroft.example">hello@mercroft.example</a>，或到前台登记。请注明姓名、意向课程与可到访时间，我们会在一个工作日内回复确认。</p>',
    '      </section>',
    '    </div>',
    '    <section class="section" aria-labelledby="faq-title">',
    '      <div class="section-head"><h2 id="faq-title">常见问题</h2></div>',
    '      <div class="faq">' + faqItems + '</div>',
    '    </section>',
    '  </div>',
    '</div>'
  ].join('\n');
}

export function courseExists(courseId: string): boolean {
  return getCourse(courseId) !== undefined;
}

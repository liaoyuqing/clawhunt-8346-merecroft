import Backbone from 'backbone';
import { bands, currencySymbol, getCourse, questions } from '../data';
import { bandForScore } from '../domain/grading';
import { QuizModel } from '../domain/quiz-model';
import type { Question } from '../types';
import { escapeHtml } from './templates';

function answerLabel(question: Question, key: string | undefined): string {
  if (!key) return '未作答';
  const option = question.options.find((item) => item.key === key);
  if (!option) return '未作答';
  return key.toUpperCase() + '. ' + option.text;
}

/** Placement test view: one question at a time, review, persistence and restart. */
export class TestView extends Backbone.View {
  events: Backbone.EventsHash = {
    'change input[name="answer"]': 'onSelect',
    'click .js-prev': 'onPrev',
    'click .js-next': 'onNext',
    'click .js-submit': 'onSubmit',
    'click .js-restart': 'onRestart'
  };

  private quiz: QuizModel;

  constructor(options?: Backbone.ViewOptions) {
    super(options);
    this.quiz = QuizModel.fromStorage();
    this.delegateEvents();
  }

  render(): this {
    if (this.quiz.hasResult()) {
      this.renderResult();
    } else {
      this.renderQuestion(false);
    }
    return this;
  }

  private pageShell(inner: string): string {
    return [
      '<div class="page test-page">',
      '  <div class="container">',
      '    <header class="page-head">',
      '      <p class="eyebrow">PLACEMENT TEST</p>',
      '      <h1>分级测试</h1>',
      '      <p class="lead">6 道单选题，约 5 分钟。提交后立即看到答对题数、建议等级与推荐课程。</p>',
      '    </header>',
      '    <section class="quiz-card" aria-label="分级测试">',
      inner,
      '    </section>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  private renderQuestion(focusFirstRadio: boolean): void {
    const question = this.quiz.currentQuestion();
    const total = questions.length;
    const index = this.quiz.getIndex();
    const selected = this.quiz.answerFor(question.id);
    const answered = selected !== undefined;
    const isLast = index === total - 1;
    const optionsHtml = question.options.map((option) => {
      const inputId = 'opt-' + question.id + '-' + option.key;
      const checked = option.key === selected ? ' checked' : '';
      return '<label class="option" for="' + inputId + '">' +
        '<input type="radio" id="' + inputId + '" name="answer" value="' + escapeHtml(option.key) + '"' + checked + ' />' +
        '<span class="option-text">' + escapeHtml(option.key.toUpperCase() + '. ' + option.text) + '</span>' +
        '</label>';
    }).join('');
    const primaryButton = isLast
      ? '<button type="button" class="btn btn-primary js-submit"' + (answered ? '' : ' disabled') + '>提交测试</button>'
      : '<button type="button" class="btn btn-primary js-next"' + (answered ? '' : ' disabled') + '>下一题</button>';
    const inner = [
      '<p class="quiz-progress" data-progress>第 ' + String(index + 1) + ' / ' + String(total) + ' 题</p>',
      '<div class="progress-track" role="progressbar" aria-label="答题进度" aria-valuemin="1" aria-valuemax="' + String(total) + '" aria-valuenow="' + String(index + 1) + '">',
      '  <div class="progress-fill" style="width: ' + String(Math.round(((index + 1) / total) * 100)) + '%"></div>',
      '</div>',
      '<form class="quiz-form" novalidate>',
      '  <fieldset class="quiz-fieldset">',
      '    <legend>',
      '      <span class="q-topic">' + escapeHtml(question.topic) + '</span>',
      '      <span class="q-prompt">' + escapeHtml(question.prompt) + '</span>',
      '    </legend>',
      '    <div class="options">' + optionsHtml + '</div>',
      '  </fieldset>',
      '  <div class="hint-slot"><p class="quiz-hint" role="status"' + (answered ? ' hidden' : '') + '>请选择一个答案</p></div>',
      '  <div class="quiz-actions">',
      '    <button type="button" class="btn btn-secondary js-prev"' + (index === 0 ? ' disabled' : '') + '>上一题</button>',
      '    ' + primaryButton,
      '  </div>',
      '</form>'
    ].join('\n');
    this.el.innerHTML = this.pageShell(inner);
    if (focusFirstRadio) {
      const firstRadio = this.el.querySelector<HTMLInputElement>('input[name="answer"]');
      firstRadio?.focus();
    }
  }

  private renderResult(): void {
    const result = this.quiz.getResult();
    if (!result) {
      this.renderQuestion(false);
      return;
    }
    const band = bandForScore(result.score, bands);
    const course = getCourse(band.courseId);
    const restored = this.quiz.isRestored();
    const reviewHtml = questions.map((question, index) => {
      const given = result.answers[question.id];
      const correct = given === question.answer;
      return [
        '<li class="review-item">',
        '  <div class="review-head">',
        '    <h3 class="review-q-title">第 ' + String(index + 1) + ' 题 · ' + escapeHtml(question.topic) + '</h3>',
        '    <span class="tag ' + (correct ? 'tag-correct' : 'tag-wrong') + '">' + (correct ? '正确' : '错误') + '</span>',
        '  </div>',
        '  <p class="review-prompt">' + escapeHtml(question.prompt) + '</p>',
        '  <p class="review-line">你的答案：' + escapeHtml(answerLabel(question, given)) + '</p>',
        '  <p class="review-line">正确答案：' + escapeHtml(answerLabel(question, question.answer)) + '</p>',
        '  <p class="review-explain">解析：' + escapeHtml(question.explanation) + '</p>',
        '</li>'
      ].join('\n');
    }).join('\n');
    const courseHtml = course
      ? [
          '<div class="recommend">',
          '  <h3>推荐课程</h3>',
          '  <p class="recommend-name">' + escapeHtml(course.name) + '</p>',
          '  <p class="recommend-line">' + String(course.weeks) + ' 周 · ' + escapeHtml(currencySymbol + String(course.price)) + '</p>',
          '  <p class="recommend-schedule">' + escapeHtml(course.schedule) + '</p>',
          '  <p class="recommend-summary">' + escapeHtml(course.summary) + '</p>',
          '  <a class="recommend-link" href="#/courses">查看课程详情 →</a>',
          '</div>'
        ].join('\n')
      : '';
    const inner = [
      '<div class="quiz-result">',
      restored ? '  <p class="result-badge">上次测试</p>' : '',
      '  <h2 class="result-title" tabindex="-1">测试结果</h2>',
      '  <div class="result-grid">',
      '    <div class="result-box">',
      '      <p class="result-label">答对题数</p>',
      '      <p class="result-score">答对 ' + String(result.score) + ' / ' + String(questions.length) + ' 题</p>',
      '    </div>',
      '    <div class="result-box">',
      '      <p class="result-label">建议等级</p>',
      '      <p class="result-level">' + escapeHtml(band.name) + '</p>',
      '    </div>',
      '  </div>',
      courseHtml,
      '  <h2 class="review-title">逐题回顾</h2>',
      '  <ol class="review-list">' + reviewHtml + '</ol>',
      '  <div class="quiz-actions">',
      '    <button type="button" class="btn btn-primary js-restart">重新测试</button>',
      '  </div>',
      '</div>'
    ].join('\n');
    this.el.innerHTML = this.pageShell(inner);
  }

  onSelect(event: JQuery.ChangeEvent): void {
    const input = event.currentTarget as HTMLInputElement;
    if (!input || input.name !== 'answer') return;
    this.quiz.select(input.value);
    this.syncControls();
  }

  private syncControls(): void {
    const answered = this.quiz.isCurrentAnswered();
    const hint = this.el.querySelector<HTMLElement>('.quiz-hint');
    if (hint) hint.hidden = answered;
    this.el.querySelectorAll<HTMLButtonElement>('.js-next, .js-submit').forEach((button) => {
      button.disabled = !answered;
    });
  }

  onPrev(): void {
    if (this.quiz.prev()) this.renderQuestion(true);
  }

  onNext(): void {
    if (this.quiz.next()) this.renderQuestion(true);
  }

  onSubmit(): void {
    const result = this.quiz.submit();
    if (!result) return;
    this.renderResult();
    const heading = this.el.querySelector<HTMLElement>('.result-title');
    heading?.focus();
    window.scrollTo(0, 0);
  }

  onRestart(): void {
    this.quiz.restart();
    this.renderQuestion(true);
  }
}

import Backbone from 'backbone';
import { bands, questions } from '../data';
import type { LevelBand, Question, StoredResult } from '../types';
import { bandForScore, gradeAnswers, scoreAnswers, validateStoredResult } from './grading';
import { clearStoredResult, hasRawResult, readRawResult, writeStoredResult } from './storage';

export interface QuizState {
  index: number;
  answers: Record<string, string>;
  result: StoredResult | null;
  restored: boolean;
}

/** Backbone.Model that owns the placement-test state machine. */
export class QuizModel extends Backbone.Model {
  defaults(): QuizState {
    return { index: 0, answers: {}, result: null, restored: false };
  }

  /** Rebuild a model from localStorage; invalid payloads are discarded silently. */
  static fromStorage(questionList: Question[] = questions, levelBands: LevelBand[] = bands): QuizModel {
    const model = new QuizModel();
    const raw = readRawResult();
    if (raw !== null) {
      const result = validateStoredResult(raw, questionList, levelBands);
      if (result) {
        model.set({ result, answers: { ...result.answers }, restored: true, index: 0 }, { silent: true });
      } else {
        clearStoredResult();
      }
    } else if (hasRawResult()) {
      // A key exists but is not valid JSON: discard it so the quiz starts clean.
      clearStoredResult();
    }
    return model;
  }

  getIndex(): number {
    return this.get('index') as number;
  }

  getAnswers(): Record<string, string> {
    return this.get('answers') as Record<string, string>;
  }

  getResult(): StoredResult | null {
    return (this.get('result') as StoredResult | null) ?? null;
  }

  isRestored(): boolean {
    return Boolean(this.get('restored'));
  }

  hasResult(): boolean {
    return this.getResult() !== null;
  }

  currentQuestion(questionList: Question[] = questions): Question {
    const question = questionList[this.getIndex()];
    if (!question) {
      throw new Error('Quiz index out of range');
    }
    return question;
  }

  answerFor(questionId: string): string | undefined {
    return this.getAnswers()[questionId];
  }

  isCurrentAnswered(questionList: Question[] = questions): boolean {
    const question = this.currentQuestion(questionList);
    return typeof this.getAnswers()[question.id] === 'string';
  }

  select(optionKey: string, questionList: Question[] = questions): void {
    if (this.hasResult()) return;
    const question = this.currentQuestion(questionList);
    if (!question.options.some((option) => option.key === optionKey)) return;
    this.set('answers', { ...this.getAnswers(), [question.id]: optionKey });
  }

  next(questionList: Question[] = questions): boolean {
    if (this.hasResult() || !this.isCurrentAnswered(questionList)) return false;
    const index = this.getIndex();
    if (index >= questionList.length - 1) return false;
    this.set('index', index + 1);
    return true;
  }

  prev(): boolean {
    if (this.hasResult()) return false;
    const index = this.getIndex();
    if (index <= 0) return false;
    this.set('index', index - 1);
    return true;
  }

  canSubmit(questionList: Question[] = questions): boolean {
    const answers = this.getAnswers();
    return (
      this.getIndex() === questionList.length - 1 &&
      this.isCurrentAnswered(questionList) &&
      questionList.every((question) => typeof answers[question.id] === 'string')
    );
  }

  submit(questionList: Question[] = questions, levelBands: LevelBand[] = bands): StoredResult | null {
    if (this.hasResult() || !this.canSubmit(questionList)) return null;
    const answers = this.getAnswers();
    const score = scoreAnswers(questionList, answers);
    const band = bandForScore(score, levelBands);
    const graded = gradeAnswers(questionList, answers, levelBands);
    const result: StoredResult = { score, level: band.level, answers: graded.answers };
    writeStoredResult(result);
    this.set({ result, restored: false });
    return result;
  }

  restart(): void {
    clearStoredResult();
    this.set({ index: 0, answers: {}, result: null, restored: false });
  }
}

// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { questions } from '../src/data';
import { QuizModel } from '../src/domain/quiz-model';
import { RESULT_KEY, readRawResult } from '../src/domain/storage';
import type { Question } from '../src/types';

const wrongKey = (question: Question): string => {
  const option = question.options.find((item) => item.key !== question.answer);
  if (!option) throw new Error('Question has no wrong option');
  return option.key;
};

function answerAll(model: QuizModel, correctCount: number): void {
  questions.forEach((question, index) => {
    model.select(index < correctCount ? question.answer : wrongKey(question));
    if (index < questions.length - 1) {
      expect(model.next()).toBe(true);
    }
  });
}

describe('QuizModel state machine', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('starts on question 1 with no selection and blocks next', () => {
    const model = new QuizModel();
    expect(model.getIndex()).toBe(0);
    expect(model.isCurrentAnswered()).toBe(false);
    expect(model.next()).toBe(false);
    expect(model.getIndex()).toBe(0);
    expect(model.hasResult()).toBe(false);
  });

  it('keeps the previous answer when moving next then prev', () => {
    const model = new QuizModel();
    model.select('b');
    expect(model.next()).toBe(true);
    expect(model.getIndex()).toBe(1);
    expect(model.next()).toBe(false);
    expect(model.prev()).toBe(true);
    expect(model.getIndex()).toBe(0);
    expect(model.answerFor('q1')).toBe('b');
  });

  it('ignores option keys that are not part of the current question', () => {
    const model = new QuizModel();
    model.select('z');
    expect(model.answerFor('q1')).toBeUndefined();
    expect(model.isCurrentAnswered()).toBe(false);
  });

  it('cannot submit before the last question', () => {
    const model = new QuizModel();
    answerAll(model, 4);
    expect(model.canSubmit()).toBe(true);
    expect(model.submit()).not.toBeNull();
  });

  it('cannot submit while the last question is unanswered', () => {
    const model = new QuizModel();
    model.next();
    expect(model.submit()).toBeNull();
    expect(window.localStorage.getItem(RESULT_KEY)).toBeNull();
  });

  it('submits 4 of 6 as A2 and writes merecroft-result with score, level and answers', () => {
    const model = new QuizModel();
    answerAll(model, 4);
    const result = model.submit();
    expect(result).not.toBeNull();
    expect(result?.score).toBe(4);
    expect(result?.level).toBe('A2');
    expect(Object.keys(result?.answers ?? {})).toHaveLength(6);
    const stored = JSON.parse(window.localStorage.getItem(RESULT_KEY) ?? '{}') as Record<string, unknown>;
    expect(stored.score).toBe(4);
    expect(stored.level).toBe('A2');
    expect(Object.keys(stored).sort()).toEqual(['answers', 'level', 'score']);
    expect(model.hasResult()).toBe(true);
    expect(model.isRestored()).toBe(false);
  });

  it.each([
    [0, 'A1'],
    [1, 'A1'],
    [2, 'A1'],
    [3, 'A2'],
    [4, 'A2'],
    [5, 'B1'],
    [6, 'B2']
  ])('grades %i correct answers as %s', (correct, level) => {
    const model = new QuizModel();
    answerAll(model, correct);
    const result = model.submit();
    expect(result?.score).toBe(correct);
    expect(result?.level).toBe(level);
  });

  it('restores a saved result from localStorage and marks it as restored', () => {
    const first = new QuizModel();
    answerAll(first, 5);
    first.submit();
    const second = QuizModel.fromStorage();
    expect(second.hasResult()).toBe(true);
    expect(second.isRestored()).toBe(true);
    expect(second.getResult()).toMatchObject({ score: 5, level: 'B1' });
  });

  it('discards corrupt or inconsistent localStorage payloads', () => {
    window.localStorage.setItem(RESULT_KEY, '{broken');
    expect(QuizModel.fromStorage().hasResult()).toBe(false);
    expect(window.localStorage.getItem(RESULT_KEY)).toBeNull();
    const valid = { score: 4, level: 'A2', answers: Object.fromEntries(questions.map((q) => [q.id, q.answer])) };
    window.localStorage.setItem(RESULT_KEY, JSON.stringify(valid));
    expect(QuizModel.fromStorage().hasResult()).toBe(false);
    expect(window.localStorage.getItem(RESULT_KEY)).toBeNull();
  });

  it('restart clears answers, result and the localStorage key', () => {
    const first = new QuizModel();
    answerAll(first, 4);
    first.submit();
    expect(readRawResult()).not.toBeNull();
    first.restart();
    expect(first.getIndex()).toBe(0);
    expect(first.getAnswers()).toEqual({});
    expect(first.hasResult()).toBe(false);
    expect(first.isRestored()).toBe(false);
    expect(window.localStorage.getItem(RESULT_KEY)).toBeNull();
  });
});

import { describe, expect, it } from 'vitest';
import { bands, courses, questions } from '../src/data';
import { bandForScore, gradeAnswers, scoreAnswers, validateStoredResult } from '../src/domain/grading';
import type { Question, StoredResult } from '../src/types';

const wrongKey = (question: Question): string => {
  const option = question.options.find((item) => item.key !== question.answer);
  if (!option) throw new Error('Question has no wrong option');
  return option.key;
};

const answersForScore = (score: number): Record<string, string> => {
  const result: Record<string, string> = {};
  questions.forEach((question, index) => {
    result[question.id] = index < score ? question.answer : wrongKey(question);
  });
  return result;
};

describe('bandForScore', () => {
  it.each([
    [0, 'A1'],
    [1, 'A1'],
    [2, 'A1'],
    [3, 'A2'],
    [4, 'A2'],
    [5, 'B1'],
    [6, 'B2']
  ])('maps score %i to level %s', (score, level) => {
    expect(bandForScore(score).level).toBe(level);
  });

  it('exposes the promised level names', () => {
    expect(bands.map((band) => band.name)).toEqual([
      'A1 Starter',
      'A2 Elementary',
      'B1 Intermediate',
      'B2 Upper Intermediate'
    ]);
  });

  it('throws for scores outside 0 to 6', () => {
    expect(() => bandForScore(7)).toThrow();
    expect(() => bandForScore(-1)).toThrow();
  });
});

describe('scoreAnswers and gradeAnswers', () => {
  it('scores 1 correct answer as A1 Starter with the 10 week GBP 180 course', () => {
    const result = gradeAnswers(questions, answersForScore(1));
    expect(result.score).toBe(1);
    expect(result.level).toBe('A1');
    const course = courses.find((item) => item.id === bandForScore(result.score).courseId);
    expect(course).toMatchObject({ name: 'A1 Starter', weeks: 10, price: 180 });
  });

  it('scores 4 correct answers as A2 Elementary with the 12 week GBP 210 course', () => {
    const result = gradeAnswers(questions, answersForScore(4));
    expect(result.score).toBe(4);
    expect(result.level).toBe('A2');
    const band = bandForScore(result.score);
    expect(band.name).toBe('A2 Elementary');
    expect(courses.find((item) => item.id === band.courseId)).toMatchObject({ name: 'A2 Elementary', weeks: 12, price: 210 });
  });

  it('scores 5 correct answers as B1 Intermediate', () => {
    const result = gradeAnswers(questions, answersForScore(5));
    expect(result.score).toBe(5);
    expect(result.level).toBe('B1');
    expect(bandForScore(5).name).toBe('B1 Intermediate');
  });

  it('scores 6 correct answers as B2 Upper Intermediate with the 14 week GBP 270 course', () => {
    const result = gradeAnswers(questions, answersForScore(6));
    expect(result.score).toBe(6);
    expect(result.level).toBe('B2');
    const band = bandForScore(result.score);
    expect(band.name).toBe('B2 Upper Intermediate');
    expect(courses.find((item) => item.id === band.courseId)).toMatchObject({ name: 'B2 Upper Intermediate', weeks: 14, price: 270 });
  });

  it('scores 0 correct answers as A1', () => {
    expect(scoreAnswers(questions, answersForScore(0))).toBe(0);
    expect(gradeAnswers(questions, answersForScore(0)).level).toBe('A1');
  });
});

describe('validateStoredResult', () => {
  const valid: StoredResult = gradeAnswers(questions, answersForScore(4));

  it('accepts a consistent stored payload', () => {
    expect(validateStoredResult(valid, questions, bands)).toEqual(valid);
  });

  it('rejects a payload whose score disagrees with level', () => {
    expect(validateStoredResult({ ...valid, level: 'B2' }, questions, bands)).toBeNull();
  });

  it('rejects a payload whose score disagrees with the recorded answers', () => {
    expect(validateStoredResult({ ...valid, score: 6, level: 'B2' }, questions, bands)).toBeNull();
  });

  it('rejects unknown option keys and missing answers', () => {
    expect(validateStoredResult({ ...valid, answers: { ...valid.answers, q1: 'z' } }, questions, bands)).toBeNull();
    const missing: Record<string, string> = { ...valid.answers };
    delete missing.q6;
    expect(validateStoredResult({ ...valid, answers: missing }, questions, bands)).toBeNull();
  });

  it('rejects null, arrays and other malformed values', () => {
    expect(validateStoredResult(null, questions, bands)).toBeNull();
    expect(validateStoredResult([], questions, bands)).toBeNull();
    expect(validateStoredResult('4', questions, bands)).toBeNull();
    expect(validateStoredResult({ score: 4.5, level: 'A2', answers: valid.answers }, questions, bands)).toBeNull();
  });
});

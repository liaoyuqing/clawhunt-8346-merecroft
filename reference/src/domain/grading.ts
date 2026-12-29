import { bands } from '../data';
import type { LevelBand, Question, StoredResult } from '../types';

/** Count how many answers match the official answer key. */
export function scoreAnswers(questionList: Question[], answers: Record<string, string>): number {
  return questionList.reduce((total, question) => total + (answers[question.id] === question.answer ? 1 : 0), 0);
}

/** Map a score to its CEFR band using assets/levels.json semantics. */
export function bandForScore(score: number, levelBands: LevelBand[] = bands): LevelBand {
  const band = levelBands.find((item) => score >= item.min && score <= item.max);
  if (!band) {
    throw new Error('No level band covers score ' + String(score));
  }
  return band;
}

/** Build the persisted result shape from raw answers. */
export function gradeAnswers(
  questionList: Question[],
  answers: Record<string, string>,
  levelBands: LevelBand[] = bands
): StoredResult {
  const score = scoreAnswers(questionList, answers);
  const band = bandForScore(score, levelBands);
  const normalized: Record<string, string> = {};
  for (const question of questionList) {
    const value = answers[question.id];
    if (typeof value === 'string') {
      normalized[question.id] = value;
    }
  }
  return { score, level: band.level, answers: normalized };
}

/** Validate a value read from localStorage before trusting it. */
export function validateStoredResult(
  raw: unknown,
  questionList: Question[],
  levelBands: LevelBand[] = bands
): StoredResult | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const candidate = raw as Record<string, unknown>;
  const score = candidate.score;
  const level = candidate.level;
  const answers = candidate.answers;
  if (typeof score !== 'number' || !Number.isInteger(score) || score < 0 || score > questionList.length) {
    return null;
  }
  if (typeof level !== 'string') {
    return null;
  }
  const band = levelBands.find((item) => item.level === level);
  if (!band || score < band.min || score > band.max) {
    return null;
  }
  if (answers === null || typeof answers !== 'object' || Array.isArray(answers)) {
    return null;
  }
  const answerMap = answers as Record<string, unknown>;
  const normalized: Record<string, string> = {};
  for (const question of questionList) {
    const value = answerMap[question.id];
    if (typeof value !== 'string' || !question.options.some((option) => option.key === value)) {
      return null;
    }
    normalized[question.id] = value;
  }
  if (scoreAnswers(questionList, normalized) !== score) {
    return null;
  }
  return { score, level, answers: normalized };
}

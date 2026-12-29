import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const read = (relativePath: string): string => {
  return readFileSync(fileURLToPath(new URL(relativePath, import.meta.url)), 'utf8');
};

describe('assets and reference stay in sync', () => {
  it.each(['questions.json', 'levels.json', 'courses.json', 'faq.json'])('%s is identical in assets/ and src/data/', (file) => {
    const canonical = JSON.parse(read('../../assets/' + file)) as unknown;
    const inApp = JSON.parse(read('../src/data/' + file)) as unknown;
    expect(inApp).toEqual(canonical);
  });

  it('design token colours from assets/design-tokens.json appear in tokens.css', () => {
    const tokens = JSON.parse(read('../../assets/design-tokens.json')) as { color: Record<string, string> };
    const css = read('../src/styles/tokens.css').toLowerCase();
    for (const value of Object.values(tokens.color)) {
      expect(css).toContain(value.toLowerCase());
    }
  });

  it('keeps six questions with four options each and one official answer', () => {
    const questions = JSON.parse(read('../src/data/questions.json')) as { questions: { answer: string; options: { key: string }[] }[] };
    expect(questions.questions).toHaveLength(6);
    for (const question of questions.questions) {
      expect(question.options).toHaveLength(4);
      expect(question.options.map((option) => option.key)).toEqual(['a', 'b', 'c', 'd']);
      expect(question.options.some((option) => option.key === question.answer)).toBe(true);
    }
  });
});

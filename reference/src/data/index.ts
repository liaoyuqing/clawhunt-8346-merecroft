import questionsRaw from './questions.json';
import levelsRaw from './levels.json';
import coursesRaw from './courses.json';
import faqRaw from './faq.json';
import type { Course, CoursesFile, FaqFile, FaqItem, LevelBand, LevelsFile, Question, QuestionsFile } from '../types';

export const questionsFile = questionsRaw as QuestionsFile;
export const questions: Question[] = questionsFile.questions;

export const levelsFile = levelsRaw as LevelsFile;
export const bands: LevelBand[] = levelsFile.bands;

export const coursesFile = coursesRaw as CoursesFile;
export const courses: Course[] = coursesFile.items;
export const currencySymbol: string = coursesFile.currencySymbol;

export const faqFile = faqRaw as FaqFile;
export const faqs: FaqItem[] = faqFile.items;

export function getCourse(id: string): Course | undefined {
  return courses.find((course) => course.id === id);
}

export function getBand(level: string): LevelBand | undefined {
  return bands.find((band) => band.level === level);
}

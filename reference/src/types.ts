export interface QuestionOption {
  key: string;
  text: string;
}

export interface Question {
  id: string;
  topic: string;
  prompt: string;
  options: QuestionOption[];
  answer: string;
  explanation: string;
}

export interface QuestionsFile {
  version: string;
  instructions: string;
  questions: Question[];
}

export interface LevelBand {
  level: string;
  name: string;
  min: number;
  max: number;
  courseId: string;
}

export interface LevelsFile {
  version: string;
  totalQuestions: number;
  bands: LevelBand[];
}

export interface Course {
  id: string;
  level: string;
  name: string;
  weeks: number;
  price: number;
  schedule: string;
  summary: string;
  topics: string[];
}

export interface CoursesFile {
  version: string;
  currency: string;
  currencySymbol: string;
  items: Course[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqFile {
  version: string;
  items: FaqItem[];
}

export interface StoredResult {
  score: number;
  level: string;
  answers: Record<string, string>;
}

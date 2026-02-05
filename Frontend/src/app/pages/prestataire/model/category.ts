// models.ts

export type QuestionType = 'text' | 'yesno';

export interface Question {
  id: string;
  label: string;
  type: QuestionType;
}



export interface Category {
  id: string;
  label: string;
  services: string[];
  questions: Question[];
}

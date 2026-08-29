export type SubjectId = 'admin' | 'labor';
export type Priority = 'A+' | 'A' | 'B+' | 'B';
export type SectionId = 'topics' | 'memorize' | 'outline' | 'calculations' | 'quiz' | 'checklist';
export type QuestionKind = 'ox' | 'multiple' | 'blank' | 'short' | 'outline';
export type GraphType = 'minimum-wage' | 'monopsony' | 'compensating-wage';

export type RecallQuestion = {
  prompt: string;
  answer: string;
};

export type StudyTopic = {
  id: string;
  subject: SubjectId;
  title: string;
  priority: Priority;
  summary: string;
  keyPoints: string[];
  examForms: string[];
  outline?: string[];
  formulas?: string[];
  recallQuestions: RecallQuestion[];
  recent?: boolean;
  graph?: GraphType;
};

export type OutlinePrompt = {
  id: string;
  topicId: string;
  prompt: string;
  issueSpotter: string;
  outline: string[];
};

export type CalculationProblem = {
  id: string;
  category: string;
  title: string;
  prompt: string;
  given?: string[];
  hints: string[];
  solution: string[];
  answer: string;
};

export type QuizQuestion = {
  id: string;
  subject: SubjectId;
  kind: QuestionKind;
  prompt: string;
  options?: string[];
  answer: string;
  acceptedAnswers?: string[];
  explanation: string;
};

export type ChecklistItem = {
  id: string;
  subject: SubjectId;
  label: string;
};

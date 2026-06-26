export type Subject = 'Math' | 'Science' | 'English';
export type Grade = 1 | 2 | 3 | 4 | 5;
export type CognitiveLevel = 'Knowing' | 'Applying' | 'Reasoning';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface QuestionRequest {
  subject: Subject;
  grade: Grade;
  learningOutcomes: string;
  cognitiveLevel: CognitiveLevel;
  difficulty: Difficulty;
  count: number;
}

export interface Question {
  id: string;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

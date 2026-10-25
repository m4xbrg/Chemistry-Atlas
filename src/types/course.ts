export type ProblemType = "multiple-choice" | "numeric" | "short-answer";

export type Difficulty = "basic" | "standard" | "challenge";

export type UnitStatus = "available" | "coming-soon" | "completed";

export type CourseDifficulty = "introductory" | "intermediate" | "advanced";

export type LessonStatus = "available" | "coming-soon";

export interface PracticeProblem {
  id: string;
  unitId: string;
  lessonId?: string;
  topic: string;
  type: ProblemType;
  difficulty: Difficulty;
  prompt: string;
  choices?: string[];
  correctAnswer: string | number;
  acceptedAnswers?: string[];
  tolerance?: number;
  unit?: string;
  hint?: string;
  solution: string;
}

export interface CourseUnit {
  id: string;
  unitNumber: number;
  title: string;
  description: string;
  status: UnitStatus;
  difficulty: CourseDifficulty;
  estimatedHours: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  lessonNumber: string;
  status: LessonStatus;
  estimatedMinutes: number;
  objectives: string[];
  sections: LessonSection[];
  keyTerms: KeyTerm[];
  notebookSummary: string[];
  workedExamples: WorkedExample[];
  practiceProblemIds: string[];
  summary: string;
}

export interface LessonSection {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface Formula {
  id: string;
  name: string;
  equation: string;
  variables: string[];
  example: string;
  unitId?: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  tags: string[];
}

export interface ProgressState {
  completedLessons: string[];
  attemptedProblems: string[];
  correctProblems: string[];
  currentUnitId: string;
  currentLessonId: string;
}

// Single source of truth for lesson content shape.
// Pedagogy: every section is a ramp — intuition (analogy-first) → the precise
// version → key equation → worked example → optional "Go deeper" (above-GC1
// material, collapsed) → checkpoint. See DESIGN.md.

export interface QuizQuestion {
  question: string;
  options: string[]; // 3-4 answer choices
  correctIndex: number; // 0-based index into options
  explanation: string; // why the correct answer is right — a teaching moment
}

export interface WorkedExample {
  prompt: string;
  solution: string; // step-by-step; use \n\n between steps
}

export interface LessonSection {
  heading: string;
  intuition: string; // plain language + a concrete analogy (always present)
  formal: string; // the precise restatement of the intuition (always present)
  keyEquation?: string;
  workedExample?: WorkedExample;
  goDeeper?: { heading: string; body: string }; // collapsed, above-GC1 depth
  checkpoint?: QuizQuestion; // quick active-recall check after the section
}

export interface Topic {
  slug: string;
  course: "gc1" | "gc2";
  title: string;
  tagline: string;
  icon: string;
  accent: "cyan" | "violet" | "amber" | "emerald" | "rose";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estMinutes: number;
  bigIdea: string; // one-sentence "if you remember one thing" anchor
  overview: string;
  sections: LessonSection[];
  keyTerms: { term: string; definition: string }[];
  quiz: QuizQuestion[]; // 6-8 end-of-module questions
}

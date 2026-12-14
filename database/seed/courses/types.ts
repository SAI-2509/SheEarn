/**
 * Course content shape used by the seeder.
 *
 * Every learner-facing string is a `{ en, ta, hi }` object so all three
 * languages live together and can be maintained without duplicating a course.
 */

export interface L {
  en: string;
  ta: string;
  hi: string;
}

export interface FlowSeed {
  title?: L;
  shape?: 'vertical' | 'cycle';
  nodes: { label: L; note?: L }[];
}

export interface ModuleSeed {
  title: L;
  durationMinutes: number;
  /** Short explanation shown under the module title. */
  summary: L;
  /** Detailed explanation. Blank lines separate paragraphs. */
  content: L;
  keyConcepts: L[];
  examples: L[];
  steps: L[];
  keyTakeaways: L[];
  flow?: FlowSeed;
}

export interface CourseSeed {
  slug: string;
  title: L;
  description: L;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  skillsTaught: string[];
  modules: ModuleSeed[];
}

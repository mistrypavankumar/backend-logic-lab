// Shared types for the backend lab.

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface CodeSnippet {
  language: string; // "java" | "http" | "sql" | "yaml" | "bash"
  code: string;
}

/**
 * A graded Java test. `call` and `expected` are Java expressions; the harness
 * compares String.valueOf(call) to String.valueOf(expected). For arrays, write
 * Arrays.toString(...) in both.
 */
export interface JavaTest {
  name: string;
  call: string;
  expected: string;
}

/** A concept lesson (Spring/JPA/etc.) — taught, not auto-run. */
export interface Lesson {
  id: string;
  slug: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  minutes: number;
  summary: string;
  realLife: string;
  codeExample: CodeSnippet;
  mentalModel?: string;
  keyPoints: string[];
  commonMistakes?: string[];
  /** What to build in your own Spring Boot project. */
  practiceTask?: string;
  fromProject?: boolean; // true if this concept is used in daxwell-scm-server
}

/**
 * A runnable SQL challenge, graded entirely in the browser via sql.js (SQLite
 * compiled to WASM). The harness creates a fresh in-memory DB, runs `schema`
 * (CREATE TABLE + seed INSERTs), then runs the learner's query and the
 * `solutionQuery` and compares the two result sets.
 */
export interface SqlChallenge {
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  category: string;
  problem: string;
  /** CREATE TABLE + INSERT seed data, run before grading. */
  schema: string;
  /** Initial SQL shown in the editor. */
  starterQuery: string;
  /** Reference query whose result set the learner must reproduce. */
  solutionQuery: string;
  /** Table names to render as a sample-data preview on the page. */
  previewTables: string[];
  /** When true, row ORDER must match (the task requires ORDER BY). */
  ordered?: boolean;
  hints: string[];
  explanation: string;
  commonMistakes?: string[];
}

// --- Guided roadmap ---
export type PathStepRef =
  | { kind: "lesson"; slug: string }
  | { kind: "challenge"; slug: string }
  | { kind: "sql"; slug: string }
  | { kind: "milestone"; text: string };

export interface PathStep {
  ref: PathStepRef;
  why?: string;
}

export interface PathStage {
  slug: string;
  title: string;
  icon: string;
  goal: string;
  steps: PathStep[];
}

/** A runnable core-Java challenge (compiled & graded via the runner). */
export interface Challenge {
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  category: string;
  problem: string;
  /** Starter Java — a non-public class the harness will call. */
  starterCode: string;
  tests: JavaTest[];
  hints: string[];
  solution: string;
  explanation: string;
  commonMistakes?: string[];
}

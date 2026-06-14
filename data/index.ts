import { Lesson, Challenge, PathStage, SqlChallenge } from "@/lib/types";
import { lessons } from "./lessons";
import { challenges } from "./challenges";
import { sqlChallenges } from "./sql-challenges";
import { pathStages } from "./path";

export const allLessons: Lesson[] = lessons;
export const allChallenges: Challenge[] = challenges;
export const allSqlChallenges: SqlChallenge[] = sqlChallenges;
export const allPathStages: PathStage[] = pathStages;

export const getLesson = (slug: string) => allLessons.find((l) => l.slug === slug);
export const getChallenge = (slug: string) => allChallenges.find((c) => c.slug === slug);
export const getSqlChallenge = (slug: string) => allSqlChallenges.find((c) => c.slug === slug);

export const sqlCategories = Array.from(new Set(allSqlChallenges.map((c) => c.category)));

// Category display order for the Concepts page.
export const LESSON_CATEGORY_ORDER = [
  "Core Java",
  "Foundations",
  "Spring Core",
  "Web",
  "Data",
  "Security",
  "Performance",
];

export const challengeCategories = Array.from(
  new Set(allChallenges.map((c) => c.category))
);

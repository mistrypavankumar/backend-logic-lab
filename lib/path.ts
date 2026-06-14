import { allPathStages, getLesson, getChallenge, getSqlChallenge } from "@/data";

export type StepStatus = "done" | "current" | "upcoming";

export interface ResolvedStep {
  key: string;
  kind: "lesson" | "challenge" | "sql" | "milestone";
  title: string;
  href?: string;
  badge?: string;
  why?: string;
  status: StepStatus;
}

export interface ResolvedStage {
  slug: string;
  title: string;
  icon: string;
  goal: string;
  steps: ResolvedStep[];
  doneCount: number;
  total: number;
}

export interface ResolvedPath {
  stages: ResolvedStage[];
  next: ResolvedStep | null;
  doneCount: number;
  total: number;
}

export function resolvePath(
  isLessonDone: (id: string) => boolean,
  isChallengeDone: (id: string) => boolean
): ResolvedPath {
  let nextFound = false;
  let next: ResolvedStep | null = null;
  let doneCount = 0;
  let total = 0;

  const stages: ResolvedStage[] = allPathStages.map((stage) => {
    let stageDone = 0;
    let stageTotal = 0;

    const steps: ResolvedStep[] = stage.steps.map((step, i) => {
      const key = `${stage.slug}-${i}`;

      if (step.ref.kind === "milestone") {
        return {
          key,
          kind: "milestone" as const,
          title: step.ref.text,
          why: step.why,
          status: (nextFound ? "upcoming" : "done") as StepStatus,
        };
      }

      const kind = step.ref.kind; // "lesson" | "challenge" | "sql"
      const item =
        kind === "lesson"
          ? getLesson(step.ref.slug)
          : kind === "sql"
            ? getSqlChallenge(step.ref.slug)
            : getChallenge(step.ref.slug);

      stageTotal += 1;
      total += 1;

      // SQL challenges share the completedChallenges store (ids are unique).
      const done = item ? (kind === "lesson" ? isLessonDone(item.id) : isChallengeDone(item.id)) : false;
      if (done) {
        stageDone += 1;
        doneCount += 1;
      }

      let status: StepStatus;
      if (done) status = "done";
      else if (!nextFound) {
        status = "current";
        nextFound = true;
      } else status = "upcoming";

      const hrefBase = kind === "lesson" ? "/learn/" : kind === "sql" ? "/sql/" : "/practice/";
      const resolved: ResolvedStep = {
        key,
        kind,
        title: item ? item.title : step.ref.slug,
        href: item ? `${hrefBase}${step.ref.slug}` : undefined,
        badge: item ? item.difficulty : undefined,
        why: step.why,
        status,
      };
      if (status === "current" && !next) next = resolved;
      return resolved;
    });

    return {
      slug: stage.slug,
      title: stage.title,
      icon: stage.icon,
      goal: stage.goal,
      steps,
      doneCount: stageDone,
      total: stageTotal,
    };
  });

  return { stages, next, doneCount, total };
}

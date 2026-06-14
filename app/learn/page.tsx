"use client";

import Link from "next/link";
import { allLessons, LESSON_CATEGORY_ORDER } from "@/data";
import DifficultyBadge from "@/components/DifficultyBadge";
import { useProgress } from "@/lib/progress";

export default function LearnPage() {
  const { isLessonDone, loaded } = useProgress();

  const groups = LESSON_CATEGORY_ORDER.map((cat) => ({
    category: cat,
    lessons: allLessons.filter((l) => l.category === cat),
  })).filter((g) => g.lessons.length > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Concepts</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Core Java fundamentals first, then the Spring Boot concepts that power a real production
          backend. Read, then practice — core Java has runnable challenges in Practice, and Spring
          concepts come with a "build it in your project" task. The ⭐ marks concepts used in a real
          production codebase.
        </p>
      </header>

      <div className="space-y-12">
        {groups.map((group) => (
          <section key={group.category}>
            <h2 className="mb-4 text-xl font-bold text-slate-800">
              {group.category}
              <span className="ml-2 text-sm font-normal text-slate-400">{group.lessons.length}</span>
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.lessons.map((l) => (
                <Link
                  key={l.id}
                  href={`/learn/${l.slug}`}
                  className="group relative flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                >
                  {loaded && isLessonDone(l.id) && (
                    <span className="absolute right-4 top-4 text-green-600" title="Done">✓</span>
                  )}
                  <div className="mb-3 flex items-center gap-2">
                    <DifficultyBadge level={l.difficulty} />
                    <span className="text-xs text-slate-400">⏱ {l.minutes} min</span>
                    {l.fromProject && <span title="Used in a real production backend">⭐</span>}
                  </div>
                  <h3 className="mb-1 text-lg font-semibold text-slate-800 group-hover:text-brand-700">
                    {l.title}
                  </h3>
                  <p className="line-clamp-2 text-sm text-slate-500">{l.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

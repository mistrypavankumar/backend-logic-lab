"use client";

import { useState } from "react";
import Link from "next/link";
import { allSqlChallenges, sqlCategories } from "@/data";
import { Difficulty } from "@/lib/types";
import DifficultyBadge from "@/components/DifficultyBadge";
import { useProgress } from "@/lib/progress";

const LEVELS: ("All" | Difficulty)[] = ["All", "Beginner", "Intermediate", "Advanced"];

export default function SqlPage() {
  const { isChallengeDone, loaded } = useProgress();
  const [level, setLevel] = useState<"All" | Difficulty>("All");
  const [cat, setCat] = useState("All");

  const filtered = allSqlChallenges.filter(
    (c) => (level === "All" || c.difficulty === level) && (cat === "All" || c.category === cat)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Practice SQL</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Real, runnable SQL against a live SQLite database — right in your browser, no setup. Write
          a query, hit Run, and it&apos;s graded against the expected result. SQL is the backbone of
          every backend.
        </p>
      </header>

      <div className="mb-8 flex flex-wrap gap-2">
        {LEVELS.map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={
              "rounded-full px-3 py-1 text-sm font-medium transition " +
              (level === l ? "bg-brand-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100")
            }
          >
            {l}
          </button>
        ))}
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700"
        >
          <option value="All">All topics</option>
          {sqlCategories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <Link
            key={c.id}
            href={`/sql/${c.slug}`}
            className="group relative flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          >
            {loaded && isChallengeDone(c.id) && (
              <span className="absolute right-4 top-4 text-green-600" title="Solved">✓</span>
            )}
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">{c.category}</span>
              <DifficultyBadge level={c.difficulty} />
            </div>
            <h3 className="mb-1 text-lg font-semibold text-slate-800 group-hover:text-brand-700">{c.title}</h3>
            <p className="line-clamp-2 text-sm text-slate-500">{c.problem}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

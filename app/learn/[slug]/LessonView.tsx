"use client";

import Link from "next/link";
import { Lesson } from "@/lib/types";
import Section from "@/components/Section";
import CodeBlock from "@/components/CodeBlock";
import DifficultyBadge from "@/components/DifficultyBadge";
import { useProgress } from "@/lib/progress";

export default function LessonView({ lesson }: { lesson: Lesson }) {
  const { isLessonDone, toggleLesson, loaded } = useProgress();
  const done = loaded && isLessonDone(lesson.id);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/learn" className="text-sm text-brand-600 hover:underline">← Concepts</Link>

      <header className="mt-4 border-b border-slate-200 pb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">{lesson.category}</span>
          <DifficultyBadge level={lesson.difficulty} />
          <span className="text-xs text-slate-400">⏱ {lesson.minutes} min</span>
          {lesson.fromProject && (
            <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700" title="Used in a real production backend">
              ⭐ used in production
            </span>
          )}
        </div>
        <h1 className="text-3xl font-bold text-slate-900">{lesson.title}</h1>
      </header>

      <div className="mt-8 space-y-8">
        <Section icon="📖" title="What it is">
          <p className="leading-relaxed">{lesson.summary}</p>
        </Section>

        <Section icon="🌍" title="Real-life analogy">
          <p className="rounded-lg bg-brand-50 p-4 leading-relaxed text-slate-700">{lesson.realLife}</p>
        </Section>

        <Section icon="💻" title="Code">
          <CodeBlock code={lesson.codeExample.code} language={lesson.codeExample.language} />
        </Section>

        {lesson.mentalModel && (
          <div className="flex gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4">
            <span aria-hidden className="text-2xl">🧠</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-500">Mental model</p>
              <p className="mt-1 leading-relaxed text-violet-900">{lesson.mentalModel}</p>
            </div>
          </div>
        )}

        <Section icon="🔑" title="Key points">
          <ul className="ml-5 list-disc space-y-1 text-sm">
            {lesson.keyPoints.map((k, i) => <li key={i}>{k}</li>)}
          </ul>
        </Section>

        {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
          <Section icon="🚫" title="Common mistakes">
            <ul className="space-y-2">
              {lesson.commonMistakes.map((m, i) => (
                <li key={i} className="flex gap-2 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-sm text-rose-800">
                  <span aria-hidden className="shrink-0">⚠️</span><span>{m}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {lesson.practiceTask && (
          <Section icon="🏗️" title="Build it in your project">
            <p className="rounded-lg border-l-4 border-brand-500 bg-white p-4 leading-relaxed shadow-sm">
              {lesson.practiceTask}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Spring runs in your own project (not the browser). Try the runnable editor on the{" "}
              <Link href="/practice" className="text-brand-600 hover:underline">Practice</Link> page for core-Java reps.
            </p>
          </Section>
        )}

        <div className="border-t border-slate-200 pt-6">
          <button
            onClick={() => toggleLesson(lesson.id)}
            className={
              "rounded-lg px-4 py-2 text-sm font-semibold transition-colors " +
              (done ? "bg-green-600 text-white hover:bg-green-700" : "border border-brand-500 text-brand-600 hover:bg-brand-50")
            }
          >
            {done ? "✓ Completed" : "Mark as complete"}
          </button>
        </div>
      </div>
    </article>
  );
}

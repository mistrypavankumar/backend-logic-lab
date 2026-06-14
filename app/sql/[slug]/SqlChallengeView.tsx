"use client";

import { useState } from "react";
import Link from "next/link";
import { SqlChallenge } from "@/lib/types";
import Section from "@/components/Section";
import CodeBlock from "@/components/CodeBlock";
import DifficultyBadge from "@/components/DifficultyBadge";
import SqlWorkspace from "@/components/SqlWorkspace";
import SchemaPreview from "@/components/SchemaPreview";
import { useProgress } from "@/lib/progress";

export default function SqlChallengeView({ challenge }: { challenge: SqlChallenge }) {
  const { isChallengeDone, completeChallenge, loaded } = useProgress();
  const done = loaded && isChallengeDone(challenge.id);
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/sql" className="text-sm text-brand-600 hover:underline">← Practice SQL</Link>

      <header className="mt-4 border-b border-slate-200 pb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">{challenge.category}</span>
          <DifficultyBadge level={challenge.difficulty} />
          {done && <span className="text-sm text-green-600">✓ Solved</span>}
        </div>
        <h1 className="text-3xl font-bold text-slate-900">{challenge.title}</h1>
        <p className="mt-2 leading-relaxed text-slate-700">{challenge.problem}</p>
      </header>

      <div className="mt-8 space-y-8">
        <Section icon="🗄️" title="The data">
          <p className="mb-3 text-sm text-slate-500">The tables you&apos;re querying, with their sample rows:</p>
          <SchemaPreview schema={challenge.schema} tables={challenge.previewTables} />
        </Section>

        <Section icon="🚀" title="Your query">
          <SqlWorkspace
            schema={challenge.schema}
            starterQuery={challenge.starterQuery}
            solutionQuery={challenge.solutionQuery}
            ordered={challenge.ordered}
            onSolved={() => completeChallenge(challenge.id)}
          />
          <p className="mt-2 text-sm text-slate-500">
            Hit Run — your SQL executes on a real SQLite database in your browser and is graded against the expected result.
          </p>
        </Section>

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <h3 className="mb-2 font-semibold text-amber-800">💡 Hints</h3>
          {hintsShown === 0 ? (
            <p className="text-sm text-amber-700">Try it first. Reveal a hint only if you&apos;re stuck.</p>
          ) : (
            <ol className="ml-5 list-decimal space-y-1 text-sm text-amber-900">
              {challenge.hints.slice(0, hintsShown).map((h, i) => <li key={i}>{h}</li>)}
            </ol>
          )}
          {hintsShown < challenge.hints.length && (
            <button
              onClick={() => setHintsShown((n) => n + 1)}
              className="mt-3 rounded-md bg-amber-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-amber-600"
            >
              {hintsShown === 0 ? "Show a hint" : "Next hint"}
            </button>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">✅ Solution</h3>
            <button
              onClick={() => setShowSolution((s) => !s)}
              className="rounded-md bg-slate-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700"
            >
              {showSolution ? "Hide" : "Show"}
            </button>
          </div>
          {showSolution && (
            <div className="mt-4 space-y-3">
              <CodeBlock code={challenge.solutionQuery} language="sql" />
              <p className="rounded-md bg-brand-50 p-3 text-sm text-slate-700">
                <span className="font-semibold text-brand-700">Why it works: </span>
                {challenge.explanation}
              </p>
            </div>
          )}
        </div>

        {challenge.commonMistakes && challenge.commonMistakes.length > 0 && (
          <Section icon="🚫" title="Common mistakes">
            <ul className="space-y-2">
              {challenge.commonMistakes.map((m, i) => (
                <li key={i} className="flex gap-2 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-sm text-rose-800">
                  <span aria-hidden className="shrink-0">⚠️</span><span>{m}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </article>
  );
}

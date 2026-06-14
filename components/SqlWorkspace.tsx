"use client";

import { useState } from "react";
import CodeEditor from "./CodeEditor";
import { gradeSql, GradeResult, QueryResult } from "@/lib/sql-runner";

// The runnable SQL box. Grades the learner's query against the reference
// solution entirely in the browser (sql.js / SQLite WASM) — no server call.
export default function SqlWorkspace({
  schema,
  starterQuery,
  solutionQuery,
  ordered,
  onSolved,
}: {
  schema: string;
  starterQuery: string;
  solutionQuery: string;
  ordered?: boolean;
  onSolved?: () => void;
}) {
  const [sql, setSql] = useState(starterQuery);
  const [result, setResult] = useState<GradeResult | null>(null);
  const [running, setRunning] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const run = async () => {
    setRunning(true);
    setResult(null);
    setLoadError(null);
    try {
      const r = await gradeSql({ schema, learnerSql: sql, solutionSql: solutionQuery, ordered });
      setResult(r);
      if (r.ok) onSolved?.();
    } catch (e) {
      setLoadError(
        "Couldn't start the in-browser database. Reload the page; if it persists the SQLite WASM file may be missing. " +
          String((e as Error).message ?? e)
      );
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-3">
      <CodeEditor value={sql} onChange={setSql} label="SQL" />

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={run}
          disabled={running}
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {running ? "Running…" : "▶ Run query"}
        </button>
        <button
          onClick={() => {
            setSql(starterQuery);
            setResult(null);
            setLoadError(null);
          }}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          Reset query
        </button>
        {running && <span className="text-xs text-slate-400">running on SQLite in your browser…</span>}
        {result && (
          <span
            className={
              "ml-auto rounded-full px-3 py-1 text-sm font-semibold " +
              (result.ok ? "bg-green-100 text-green-700" : "bg-rose-100 text-rose-700")
            }
          >
            {result.ok ? "🎉 Correct!" : "Not quite"}
          </span>
        )}
      </div>

      {loadError && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">⚠️ {loadError}</div>
      )}

      {result?.error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm">
          <p className="font-semibold text-rose-700">SQL error</p>
          <pre className="mt-1 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-rose-800">{result.error}</pre>
        </div>
      )}

      {result && !result.error && !result.ok && result.message && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{result.message}</div>
      )}

      {result?.actual && (
        <ResultTable
          title={result.ok ? "Your result ✓" : "Your result"}
          data={result.actual}
          tone={result.ok ? "ok" : "bad"}
        />
      )}

      {result && !result.ok && result.expected && (
        <ResultTable title="Expected result" data={result.expected} tone="expected" />
      )}
    </div>
  );
}

function ResultTable({
  title,
  data,
  tone,
}: {
  title: string;
  data: QueryResult;
  tone: "ok" | "bad" | "expected";
}) {
  const border =
    tone === "ok" ? "border-green-200" : tone === "expected" ? "border-emerald-200" : "border-slate-200";
  const head =
    tone === "ok" ? "text-green-700" : tone === "expected" ? "text-emerald-700" : "text-slate-600";

  return (
    <div className={"overflow-hidden rounded-lg border " + border}>
      <div className={"border-b bg-slate-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide " + head + " " + border}>
        {title} · {data.values.length} row{data.values.length === 1 ? "" : "s"}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {data.columns.map((c) => (
                <th key={c} className="px-3 py-1.5 font-mono text-xs font-semibold text-slate-500">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.values.length === 0 ? (
              <tr>
                <td colSpan={Math.max(data.columns.length, 1)} className="px-3 py-2 text-xs italic text-slate-400">
                  (no rows)
                </td>
              </tr>
            ) : (
              data.values.map((row, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-0">
                  {row.map((cell, j) => (
                    <td key={j} className="px-3 py-1.5 font-mono text-xs text-slate-700">
                      {cell === null ? <span className="italic text-slate-400">NULL</span> : String(cell)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

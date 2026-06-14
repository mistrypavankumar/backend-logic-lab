"use client";

import { useState } from "react";
import { JavaTest } from "@/lib/types";
import CodeEditor from "./CodeEditor";

interface CaseResult {
  name: string;
  passed: boolean;
  expected: string;
  actual: string;
}
interface RunResult {
  cases: CaseResult[];
  logs: string;
  compileError?: string;
  runtimeError?: string;
  providerError?: string;
}

// The runnable Java box. Sends code + tests to /api/run-java (real javac via the
// configured provider), then shows per-test results, compile errors, and output.
export default function JavaWorkspace({
  starterCode,
  tests,
  onAllPassed,
}: {
  starterCode: string;
  tests: JavaTest[];
  onAllPassed?: () => void;
}) {
  const [code, setCode] = useState(starterCode);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);

  const run = async () => {
    setRunning(true);
    setResult(null);
    try {
      const res = await fetch("/api/run-java", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, tests }),
      });
      const r: RunResult = await res.json();
      setResult(r);
      const allPassed =
        r.cases.length === tests.length && r.cases.every((c) => c.passed) && !r.compileError;
      if (allPassed) onAllPassed?.();
    } catch (e) {
      setResult({ cases: [], logs: "", providerError: String(e) });
    } finally {
      setRunning(false);
    }
  };

  const passed = result?.cases.filter((c) => c.passed).length ?? 0;
  const allPassed =
    !!result && !result.compileError && result.cases.length > 0 && passed === result.cases.length;

  return (
    <div className="space-y-3">
      <CodeEditor value={code} onChange={setCode} />

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={run}
          disabled={running}
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {running ? "Compiling…" : "▶ Run code"}
        </button>
        <button
          onClick={() => {
            setCode(starterCode);
            setResult(null);
          }}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          Reset code
        </button>
        {running && <span className="text-xs text-slate-400">compiling on the server…</span>}
        {result && result.cases.length > 0 && (
          <span
            className={
              "ml-auto rounded-full px-3 py-1 text-sm font-semibold " +
              (allPassed ? "bg-green-100 text-green-700" : "bg-rose-100 text-rose-700")
            }
          >
            {allPassed ? "🎉 All tests passed!" : `${passed}/${result.cases.length} passed`}
          </span>
        )}
      </div>

      {result && (
        <div className="space-y-2">
          {result.providerError && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              ⚠️ {result.providerError}
            </div>
          )}
          {result.compileError && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm">
              <p className="font-semibold text-rose-700">Compile error</p>
              <pre className="mt-1 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-rose-800">
                {result.compileError}
              </pre>
            </div>
          )}

          {result.cases.map((c, i) => (
            <div
              key={i}
              className={
                "rounded-lg border p-3 text-sm " +
                (c.passed ? "border-green-200 bg-green-50" : "border-rose-200 bg-rose-50")
              }
            >
              <div className="flex items-center gap-2 font-medium">
                <span>{c.passed ? "✅" : "❌"}</span>
                <span className={c.passed ? "text-green-800" : "text-rose-800"}>{c.name}</span>
              </div>
              {!c.passed && (
                <div className="mt-1 font-mono text-xs">
                  <div className="text-slate-600">
                    expected: <span className="text-green-700">{c.expected}</span>
                  </div>
                  <div className="text-slate-600">
                    got: <span className="text-rose-700">{c.actual}</span>
                  </div>
                </div>
              )}
            </div>
          ))}

          {result.runtimeError && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm">
              <p className="font-semibold text-rose-700">Runtime error</p>
              <pre className="mt-1 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-rose-800">
                {result.runtimeError}
              </pre>
            </div>
          )}

          {result.logs && (
            <div className="rounded-lg border border-slate-700 bg-slate-900 p-3">
              <p className="mb-1 text-xs font-semibold uppercase text-slate-400">Console output</p>
              <pre className="overflow-x-auto font-mono text-xs text-slate-200">{result.logs}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

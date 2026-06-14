"use client";

import { useEffect, useState } from "react";
import { previewTable, QueryResult } from "@/lib/sql-runner";

// Renders the sample data of each table a challenge uses, so learners can see
// what they're querying. Loads via sql.js on mount (client-only).
export default function SchemaPreview({
  schema,
  tables,
}: {
  schema: string;
  tables: string[];
}) {
  const [data, setData] = useState<Record<string, QueryResult | null>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const entries = await Promise.all(
          tables.map(async (t) => [t, await previewTable(schema, t)] as const)
        );
        if (!cancelled) setData(Object.fromEntries(entries));
      } catch (e) {
        if (!cancelled) setError(String((e as Error).message ?? e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [schema, tables]);

  if (error) {
    return <p className="text-sm text-amber-700">Couldn't load the sample data: {error}</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {tables.map((t) => {
        const d = data[t];
        return (
          <div key={t} className="overflow-hidden rounded-lg border border-slate-200">
            <div className="border-b border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-600">
              {t}
            </div>
            <div className="overflow-x-auto">
              {!d ? (
                <p className="px-3 py-2 text-xs text-slate-400">loading…</p>
              ) : (
                <table className="min-w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      {d.columns.map((c) => (
                        <th key={c} className="px-3 py-1.5 font-mono text-xs font-semibold text-slate-500">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {d.values.map((row, i) => (
                      <tr key={i} className="border-b border-slate-100 last:border-0">
                        {row.map((cell, j) => (
                          <td key={j} className="px-3 py-1.5 font-mono text-xs text-slate-700">
                            {cell === null ? <span className="italic text-slate-400">NULL</span> : String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

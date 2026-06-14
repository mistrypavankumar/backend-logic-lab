// In-browser SQL grading via sql.js (SQLite compiled to WASM). The WASM binary
// is self-hosted at /public/sql-wasm.wasm (see next.config.js + the postinstall
// copy), so this runs fully client-side with no server or network call.
//
// Grading: run `schema` then the SQL on a fresh in-memory DB and take the result
// of the LAST statement that returned rows. Do the same for the reference
// solution, then compare the two result sets (column names + cell values; row
// order only when the challenge is marked `ordered`).

import type { Database, SqlJsStatic } from "sql.js";

export interface QueryResult {
  columns: string[];
  values: (string | number | null)[][];
}

export interface GradeResult {
  ok: boolean;
  /** The learner's result set (last statement that returned rows). */
  actual?: QueryResult;
  /** The reference result set the learner had to reproduce. */
  expected?: QueryResult;
  /** SQL error thrown by the learner's query, if any. */
  error?: string;
  /** Human-readable reason the answer was judged wrong (when no SQL error). */
  message?: string;
}

let sqlPromise: Promise<SqlJsStatic> | null = null;

function getSql(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    // Dynamic import keeps the WASM loader out of the server bundle.
    sqlPromise = import("sql.js").then((mod) =>
      (mod.default as unknown as (config?: object) => Promise<SqlJsStatic>)({
        locateFile: (file: string) => `/${file}`,
      })
    );
  }
  return sqlPromise;
}

type RawResult = { columns: string[]; values: unknown[][] };

function normalizeCell(v: unknown): string | number | null {
  if (v === null || v === undefined) return null;
  if (typeof v === "number" || typeof v === "string") return v;
  if (v instanceof Uint8Array) return "[blob]";
  return String(v);
}

function lastResult(results: RawResult[]): QueryResult | null {
  if (!results.length) return null;
  const r = results[results.length - 1];
  return {
    columns: r.columns,
    values: r.values.map((row) => row.map(normalizeCell)),
  };
}

function runOnFreshDb(SQL: SqlJsStatic, schema: string, sql: string): QueryResult | null {
  let db: Database | null = null;
  try {
    db = new SQL.Database();
    db.run(schema);
    const results = db.exec(sql) as unknown as RawResult[];
    return lastResult(results);
  } finally {
    db?.close();
  }
}

function rowsEqual(a: QueryResult, b: QueryResult, ordered: boolean): boolean {
  if (a.values.length !== b.values.length) return false;
  const aRows = a.values.map((r) => JSON.stringify(r));
  const bRows = b.values.map((r) => JSON.stringify(r));
  if (!ordered) {
    aRows.sort();
    bRows.sort();
  }
  return aRows.every((row, i) => row === bRows[i]);
}

function columnsEqual(a: QueryResult, b: QueryResult): boolean {
  return a.columns.length === b.columns.length && a.columns.every((c, i) => c === b.columns[i]);
}

export async function gradeSql(opts: {
  schema: string;
  learnerSql: string;
  solutionSql: string;
  ordered?: boolean;
}): Promise<GradeResult> {
  const SQL = await getSql();

  const expected = runOnFreshDb(SQL, opts.schema, opts.solutionSql);

  let actual: QueryResult | null;
  try {
    actual = runOnFreshDb(SQL, opts.schema, opts.learnerSql);
  } catch (e) {
    return { ok: false, expected: expected ?? undefined, error: String((e as Error).message ?? e) };
  }

  if (!actual) {
    return {
      ok: false,
      expected: expected ?? undefined,
      message: "Your SQL ran but returned no result set. Make sure it ends with a SELECT.",
    };
  }
  if (!expected) {
    // Should not happen for shipped challenges; guard anyway.
    return { ok: false, actual, message: "Internal: the reference solution returned no rows." };
  }

  if (!columnsEqual(actual, expected)) {
    return {
      ok: false,
      actual,
      expected,
      message: `Columns don't match. Expected [${expected.columns.join(", ")}], got [${actual.columns.join(", ")}].`,
    };
  }
  if (!rowsEqual(actual, expected, !!opts.ordered)) {
    return {
      ok: false,
      actual,
      expected,
      message: opts.ordered
        ? "Right columns, but the rows (or their order) don't match. This task needs a specific ORDER BY."
        : "Right columns, but the set of rows doesn't match.",
    };
  }

  return { ok: true, actual, expected };
}

/** Run a single SELECT against the schema for the sample-data preview. */
export async function previewTable(schema: string, table: string): Promise<QueryResult | null> {
  const SQL = await getSql();
  return runOnFreshDb(SQL, schema, `SELECT * FROM ${table};`);
}

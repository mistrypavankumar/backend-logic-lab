import { NextRequest, NextResponse } from "next/server";

// Runs the learner's Java through an external execution provider (server-side,
// so no CORS and the provider is swappable). Default: Wandbox (free, no key).
// To use a self-hosted Piston instead, set JAVA_RUNNER=piston and
// PISTON_URL=http://localhost:2000/api/v2/execute.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ASCII Unit Separator — never appears in normal output and has no multi-byte
// encoding ambiguity (a § got mangled in transit and leaked into the console).
const SEP = "\u001f";

interface JavaTest {
  name: string;
  call: string;
  expected: string;
}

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

// Build a single Java source file: shared imports, the learner's (non-public)
// class, and a harness `Main` that runs each test and prints a §-delimited line.
function buildSource(userCode: string, tests: JavaTest[]): string {
  const calls = tests
    .map(
      (t) =>
        `    __t(${JSON.stringify(t.name)}, String.valueOf(${t.call}), String.valueOf(${t.expected}));`
    )
    .join("\n");
  return `import java.util.*;
import java.util.stream.*;
import java.util.function.*;

${userCode}

class Main {
  public static void main(String[] __args) {
${calls}
  }
  static void __t(String n, String got, String exp) {
    System.out.println("\\u001f" + n + "\\u001f" + (got.equals(exp) ? "PASS" : "FAIL") + "\\u001f" + got + "\\u001f" + exp);
  }
}
`;
}

async function runWandbox(source: string): Promise<{ stdout: string; compileError: string; runtimeError: string }> {
  const res = await fetch("https://wandbox.org/api/compile.json", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ compiler: "openjdk-jdk-21+35", code: source }),
  });
  if (!res.ok) throw new Error(`Wandbox HTTP ${res.status}`);
  const d = await res.json();
  return {
    stdout: d.program_output ?? "",
    compileError: d.compiler_error ?? "",
    runtimeError: d.program_error ?? "",
  };
}

async function runPiston(source: string): Promise<{ stdout: string; compileError: string; runtimeError: string }> {
  const url = process.env.PISTON_URL ?? "http://localhost:2000/api/v2/execute";
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language: "java",
      version: "*",
      files: [{ name: "Main.java", content: source }],
    }),
  });
  if (!res.ok) throw new Error(`Piston HTTP ${res.status}`);
  const d = await res.json();
  return {
    stdout: d.run?.stdout ?? "",
    compileError: d.compile?.code ? d.compile?.stderr ?? "" : "",
    runtimeError: d.run?.stderr ?? "",
  };
}

export async function POST(req: NextRequest) {
  let body: { code?: string; tests?: JavaTest[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  const code = body.code ?? "";
  const tests = Array.isArray(body.tests) ? body.tests : [];
  const source = buildSource(code, tests);

  let exec: { stdout: string; compileError: string; runtimeError: string };
  try {
    exec =
      process.env.JAVA_RUNNER === "piston"
        ? await runPiston(source)
        : await runWandbox(source);
  } catch (e) {
    const result: RunResult = {
      cases: [],
      logs: "",
      providerError:
        "Couldn't reach the code runner. Check your connection (or configure a self-hosted runner). " +
        String(e),
    };
    return NextResponse.json(result);
  }

  if (exec.compileError && exec.compileError.trim() !== "") {
    return NextResponse.json({ cases: [], logs: "", compileError: exec.compileError } as RunResult);
  }

  // Split stdout into grading lines (start with SEP) and plain console output.
  const lines = exec.stdout.split("\n");
  const cases: CaseResult[] = [];
  const logs: string[] = [];
  for (const line of lines) {
    if (line.startsWith(SEP)) {
      const [, name, status, got, exp] = line.split(SEP);
      cases.push({
        name: name ?? "",
        passed: status === "PASS",
        actual: got ?? "",
        expected: exp ?? "",
      });
    } else if (line.length) {
      logs.push(line);
    }
  }

  const result: RunResult = {
    cases,
    logs: logs.join("\n"),
    runtimeError: exec.runtimeError?.trim() ? exec.runtimeError : undefined,
  };
  return NextResponse.json(result);
}

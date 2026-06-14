"use client";

import { useRef } from "react";

// Lightweight code editor: textarea + line-number gutter, Tab-to-indent, and
// Enter auto-indent (keeps indentation, +1 level after an opener).
export default function CodeEditor({
  value,
  onChange,
  label = "Java",
}: {
  value: string;
  onChange: (next: string) => void;
  label?: string;
}) {
  const taRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const lineCount = Math.max(value.split("\n").length, 1);

  const syncScroll = () => {
    if (gutterRef.current && taRef.current) {
      gutterRef.current.scrollTop = taRef.current.scrollTop;
    }
  };

  const setCaret = (pos: number) => {
    const ta = taRef.current;
    requestAnimationFrame(() => {
      if (ta) ta.selectionStart = ta.selectionEnd = pos;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const ta = e.currentTarget;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    if (e.key === "Tab") {
      e.preventDefault();
      onChange(value.slice(0, start) + "    " + value.slice(end));
      setCaret(start + 4);
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const before = value.slice(0, start);
      const after = value.slice(end);
      const lineStart = before.lastIndexOf("\n") + 1;
      const indent = before.slice(lineStart).match(/^[ \t]*/)?.[0] ?? "";
      const lastChar = before.replace(/[ \t]*$/, "").slice(-1);
      const opens = lastChar === "{" || lastChar === "(" || lastChar === "[";
      const insert = "\n" + (opens ? indent + "    " : indent);
      onChange(before + insert + after);
      setCaret(start + insert.length);
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900 font-mono text-sm">
      <div className="flex items-center border-b border-slate-700 px-3 py-1.5">
        <span className="text-xs uppercase tracking-wide text-slate-500">{label}</span>
      </div>
      <div className="flex">
        <div
          ref={gutterRef}
          aria-hidden
          className="select-none overflow-hidden py-3 pl-3 pr-2 text-right text-slate-600"
          style={{ lineHeight: "1.6rem" }}
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          ref={taRef}
          value={value}
          spellCheck={false}
          wrap="off"
          aria-label={`${label} code editor`}
          onChange={(e) => onChange(e.target.value)}
          onScroll={syncScroll}
          onKeyDown={handleKeyDown}
          rows={Math.min(Math.max(lineCount, 8), 24)}
          className="w-full resize-none overflow-x-auto whitespace-pre bg-transparent py-3 pr-3 text-slate-100 caret-brand-500 outline-none"
          style={{ lineHeight: "1.6rem" }}
        />
      </div>
    </div>
  );
}

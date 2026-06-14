"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/path", label: "Roadmap" },
  { href: "/learn", label: "Concepts" },
  { href: "/practice", label: "Practice" },
  { href: "/sql", label: "SQL" },
];

export default function Navbar() {
  const pathname = usePathname();
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-800">
          <span className="text-xl">☕</span>
          <span>Backend <span className="text-brand-600">Logic Lab</span></span>
        </Link>
        <div className="flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                "rounded-md px-3 py-1.5 text-sm font-medium transition " +
                (active(l.href) ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100")
              }
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

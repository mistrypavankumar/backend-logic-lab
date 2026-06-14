import Link from "next/link";
import { allLessons, allChallenges } from "@/data";
import ContinuePath from "@/components/ContinuePath";

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-50 to-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center">
          <span className="inline-block rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-700 shadow-sm">
            ☕ Java &amp; Spring Boot — learn by doing
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            Become a <span className="text-brand-600">backend developer</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Concepts drawn from a real production backend — REST &amp; GraphQL, JPA,
            transactions, security/JWT, caching, migrations — plus a{" "}
            <strong>runnable Java editor</strong> that compiles and grades your code.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/learn" className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700">
              Learn concepts →
            </Link>
            <Link href="/practice" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">
              Practice Java
            </Link>
          </div>
          <div className="mt-10 flex justify-center gap-8 text-center">
            <Stat n={`${allLessons.length}`} label="Concepts" />
            <Stat n={`${allChallenges.length}`} label="Runnable challenges" />
            <Stat n="Real" label="Production-grounded" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-12">
        <ContinuePath />
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-800">How it works</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <Step icon="📖" title="Learn the concept" text="Each topic is explained simply, with real code and the mistakes to avoid — grounded in patterns a real backend uses." />
          <Step icon="⌨️" title="Run real Java" text="The practice editor compiles and grades your Java on a real JDK — instant pass/fail, like the frontend lab." />
          <Step icon="🏗️" title="Build it for real" text="Each concept ends with a task to do in your own Spring Boot project — the only way Spring truly sticks." />
        </div>
      </section>
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="text-3xl font-extrabold text-brand-600">{n}</div>
      <div className="text-sm text-slate-500">{label}</div>
    </div>
  );
}
function Step({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-3 font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{text}</p>
    </div>
  );
}

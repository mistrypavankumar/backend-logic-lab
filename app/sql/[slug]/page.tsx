import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSqlChallenge, allSqlChallenges } from "@/data";
import SqlChallengeView from "./SqlChallengeView";

export function generateStaticParams() {
  return allSqlChallenges.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getSqlChallenge(params.slug);
  return { title: c ? `${c.title} — Backend Logic Lab` : "Not found" };
}

export default function Page({ params }: { params: { slug: string } }) {
  const challenge = getSqlChallenge(params.slug);
  if (!challenge) notFound();
  return <SqlChallengeView challenge={challenge} />;
}

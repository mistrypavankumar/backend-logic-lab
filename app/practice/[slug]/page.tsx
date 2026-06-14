import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getChallenge, allChallenges } from "@/data";
import ChallengeView from "./ChallengeView";

export function generateStaticParams() {
  return allChallenges.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getChallenge(params.slug);
  return { title: c ? `${c.title} — Backend Logic Lab` : "Not found" };
}

export default function Page({ params }: { params: { slug: string } }) {
  const challenge = getChallenge(params.slug);
  if (!challenge) notFound();
  return <ChallengeView challenge={challenge} />;
}

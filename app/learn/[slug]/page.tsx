import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLesson, allLessons } from "@/data";
import LessonView from "./LessonView";

export function generateStaticParams() {
  return allLessons.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = getLesson(params.slug);
  return { title: l ? `${l.title} — Backend Logic Lab` : "Not found" };
}

export default function Page({ params }: { params: { slug: string } }) {
  const lesson = getLesson(params.slug);
  if (!lesson) notFound();
  return <LessonView lesson={lesson} />;
}

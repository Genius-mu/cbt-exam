import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExamRoom from "@/components/ExamRoom";
import { courses, findCourse } from "@/data/courses";

type Props = { params: Promise<{ code: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ code: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = findCourse((await params).code);
  return { title: course ? `${course.code} ${course.title}` : "Course not found" };
}

export default async function ExamPage({ params }: Props) {
  const course = findCourse((await params).code);
  if (!course) notFound();
  return <ExamRoom slug={course.slug} />;
}

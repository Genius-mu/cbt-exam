"use client";

import Link from "next/link";
import type { Course } from "@/data/courses";
import { useExam } from "@/store/exam";

const field = "mt-1 block h-12 w-full rounded-md border border-line bg-white px-3 font-normal";

export default function StartForm({ course }: { course: Course }) {
  const begin = useExam((s) => s.begin);

  function start(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    begin(course.slug, String(data.get("name")).trim(), String(data.get("matric")).trim(), course.minutes);
  }

  return (
    <main className="m-auto w-full max-w-lg px-5 py-12">
      <h1 className="text-4xl font-bold">{course.code}</h1>
      <p className="mt-1 text-lg text-soft">{course.title}</p>
      <p className="mt-6">
        You have {course.minutes} minutes for {course.questions.length} questions. The clock starts when you
        press Start exam and keeps running if you leave the page. Your answers are submitted when time runs out.
      </p>
      <form onSubmit={start} className="mt-8 space-y-5">
        <label className="block font-semibold">
          Full name
          <input name="name" required pattern=".*\S.*" autoComplete="name" className={field} />
        </label>
        <label className="block font-semibold">
          Matric number
          <input name="matric" required pattern=".*\S.*" autoComplete="off" className={field} />
        </label>
        <div className="flex items-center gap-6">
          <button className="rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-deep">Start exam</button>
          <Link href="/" className="py-3 font-semibold text-brand underline underline-offset-4">
            Pick another course
          </Link>
        </div>
      </form>
    </main>
  );
}

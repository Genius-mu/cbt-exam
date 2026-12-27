"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import type { Course } from "@/data/courses";
import { type Attempt, useExam } from "@/store/exam";

const LETTERS = "ABCD";

export default function Results({ course, attempt }: { course: Course; attempt: Attempt }) {
  const reset = useExam((s) => s.reset);
  const { questions } = course;
  const score = questions.filter((q, i) => attempt.answers[i] === q.answer).length;

  return (
    <>
      <header className="bg-brand px-5 py-12 text-white sm:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg">
            {course.code}, {attempt.name}
          </p>
          <h1 className="mt-1 text-4xl font-bold sm:text-5xl">
            You scored {score} out of {questions.length}
          </h1>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <button
              onClick={() => reset(course.slug)}
              className="rounded-md bg-white px-6 py-3 font-semibold text-brand hover:bg-pick"
            >
              Take it again
            </button>
            <Link href="/" className="py-3 font-semibold underline underline-offset-4">
              Pick another course
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[53rem] px-5 py-10 sm:px-10">
        <h2 className="text-2xl font-bold">Corrections</h2>
        <ol className="mt-4 divide-y divide-line">
          {questions.map((q, i) => {
            const mine = attempt.answers[i];
            const right = mine === q.answer;
            return (
              <li key={i} className="flex gap-4 py-5">
                <span
                  className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border-2 border-brand ${right ? "bg-brand text-white" : "text-brand"}`}
                >
                  {right ? <Check size={18} aria-label="Correct" /> : <X size={18} aria-label="Wrong" />}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">
                    {i + 1}. {q.text}
                  </p>
                  {!right && (
                    <p className="mt-1 text-soft">
                      {mine === undefined ? "Not answered" : `Your answer: ${LETTERS[mine]}. ${q.options[mine]}`}
                    </p>
                  )}
                  <p className="mt-1">
                    Correct answer: {LETTERS[q.answer]}. {q.options[q.answer]}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </main>
    </>
  );
}

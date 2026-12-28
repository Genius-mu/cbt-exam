"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { courses } from "@/data/courses";
import { themeStyle } from "@/lib/themeStyle";
import { useInBrowser } from "@/lib/useInBrowser";
import { useExam } from "@/store/exam";
import CourseArt from "./CourseArt";

export default function CourseList() {
  const inBrowser = useInBrowser();
  const attempts = useExam((s) => s.attempts);
  const results = useExam((s) => s.results);

  return (
    <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
      {courses.map((c) => {
        const attempt = inBrowser ? attempts[c.slug] : undefined;
        const running = !!attempt && !attempt.submittedAt;
        const mine = inBrowser ? results.filter((r) => r.slug === c.slug) : [];
        const best = mine.length ? Math.max(...mine.map((r) => Math.round((r.score / r.total) * 100))) : null;
        return (
          <li key={c.slug} style={themeStyle(c.theme)}>
            <Link
              href={`/exam/${c.slug}`}
              className="cover group relative flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl p-6 shadow-sheet sm:p-8"
            >
              <CourseArt
                art={c.theme.art}
                className="absolute -top-2 -right-16 h-[82%] w-auto transition-transform duration-500 ease-out group-hover:scale-106 sm:-right-10 sm:h-[88%]"
              />
              <span className="absolute inset-0 bg-linear-to-t from-deep from-15% to-transparent to-65%" aria-hidden />
              <span className="relative flex min-h-24 items-start">
                {best !== null && (
                  <span className="grid size-24 -rotate-12 place-content-center rounded-full border-4 border-double border-pop bg-deep/80 text-center leading-tight text-pop">
                    <span className="text-sm font-semibold">Best</span>
                    <span className="font-display text-2xl font-bold">{best}%</span>
                  </span>
                )}
              </span>
              <span className="relative flex flex-wrap items-end justify-between gap-x-5 gap-y-5">
                <span>
                  <span className="block font-display text-4xl font-bold sm:text-5xl">{c.code}</span>
                  <span className="mt-1.5 block text-lg font-semibold">{c.title}</span>
                  <span className="block">
                    {c.questions.length} questions, {c.minutes} minutes
                  </span>
                </span>
                <span className="btn btn-pop group-hover:bg-white">
                  {running ? "Continue" : attempt ? "See result" : "Take quiz"} <ArrowRight size={18} aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

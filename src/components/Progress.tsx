"use client";

import { courses, findCourse } from "@/data/courses";
import { useInBrowser } from "@/lib/useInBrowser";
import { useExam } from "@/store/exam";

const percent = (r: { score: number; total: number }) => Math.round((r.score / r.total) * 100);

/** Past timed exams as bars, oldest to newest. Hidden until there is one. */
export default function Progress() {
  const inBrowser = useInBrowser();
  const results = useExam((s) => s.results);
  if (!inBrowser || results.length === 0) return null;

  const recent = results.slice(0, 8).reverse();
  const average = Math.round(results.reduce((sum, r) => sum + percent(r), 0) / results.length);
  const taken = new Set(results.map((r) => r.slug)).size;

  return (
    <section className="mt-20 grid gap-8 rounded-3xl bg-white p-6 shadow-sheet sm:p-10 md:items-center md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
      <div>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Your average is {average}%</h2>
        <p className="mt-3 text-lg text-soft">
          From {results.length} timed exam{results.length > 1 ? "s" : ""}, in {taken} of {courses.length} courses.
        </p>
      </div>
      <ol className="flex h-52 items-end gap-2 border-b border-line pb-1 sm:gap-4 md:justify-end" aria-label="Your latest scores, oldest first">
        {recent.map((r) => {
          const course = findCourse(r.slug);
          return (
            <li key={r.when} className="flex h-full max-w-20 flex-1 flex-col justify-end text-center text-sm">
              <b className="mb-1">{percent(r)}%</b>
              <span
                className="block min-h-1 rounded-t-lg"
                style={{ height: `${percent(r) * 0.72}%`, background: course?.theme.main }}
                aria-hidden
              />
              <span className="mt-2 leading-tight text-soft">{course?.code}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

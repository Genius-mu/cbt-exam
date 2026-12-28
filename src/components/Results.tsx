"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Minus, X } from "lucide-react";
import { type Course, LETTERS } from "@/data/types";
import { type Attempt, useExam } from "@/store/exam";
import CourseArt from "./CourseArt";
import TopBar from "./TopBar";

function duration(ms: number) {
  const seconds = Math.max(1, Math.round(ms / 1000));
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return [m && `${m} min`, s && `${s} s`].filter(Boolean).join(" ");
}

export default function Results({ course, attempt }: { course: Course; attempt: Attempt }) {
  const reset = useExam((s) => s.reset);
  const begin = useExam((s) => s.begin);
  const [onlyMissed, setOnlyMissed] = useState(false);

  const { order, answers, mode, endsAt, startedAt, submittedAt } = attempt;
  const rows = order.map((id, i) => {
    const q = course.questions[id];
    const mine = answers[id];
    return { ...q, id, n: i + 1, mine, right: mine === q.answer };
  });
  const missed = rows.filter((r) => !r.right);
  const score = rows.length - missed.length;
  const percent = Math.round((score / rows.length) * 100);
  const timedOut = endsAt !== null && submittedAt === endsAt;

  const weakest = [...new Set(rows.map((r) => r.topic))]
    .map((name) => {
      const all = rows.filter((r) => r.topic === name);
      const right = all.filter((r) => r.right).length;
      return { name, right, total: all.length, share: right / all.length };
    })
    .sort((a, b) => a.share - b.share || b.total - a.total);

  const optionText = (r: (typeof rows)[number], letter: (typeof LETTERS)[number]) =>
    `${letter}. ${r.options[LETTERS.indexOf(letter)]}`;

  return (
    <>
      <div className="cover relative overflow-hidden">
        <CourseArt art={course.theme.art} className="absolute -top-10 left-[30%] h-[120%] w-auto opacity-25 max-md:hidden" />
        <TopBar />
        <section className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 pb-36 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:pt-12 md:pb-44">
          <div>
            <p className="text-lg font-semibold">
              {course.code} {mode === "exam" ? "timed exam" : "practice"}
            </p>
            <h1 className="mt-3 max-w-2xl font-display text-5xl leading-[1.06] font-bold sm:text-6xl">
              You scored {score} out of {rows.length}
            </h1>
            <p className="mt-5 max-w-xl text-xl">
              {timedOut
                ? "Time ran out, so your answers were submitted for you."
                : mode === "exam" && submittedAt
                  ? `You used ${duration(submittedAt - startedAt)} of ${course.minutes} min.`
                  : ""}{" "}
              {missed.length === 0
                ? "Every answer was right."
                : weakest.length > 1 && weakest[0].share < 1
                  ? `Start revising with ${weakest[0].name.toLowerCase()}.`
                  : ""}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {missed.length > 0 && (
                <button
                  className="btn btn-pop"
                  onClick={() => {
                    begin(course.slug, "practice", missed.map((r) => r.id));
                    window.scrollTo(0, 0);
                  }}
                >
                  Practise the {missed.length} you missed
                </button>
              )}
              <button
                className={`btn ${missed.length ? "btn-ghost" : "btn-pop"}`}
                onClick={() => {
                  reset(course.slug);
                  window.scrollTo(0, 0);
                }}
              >
                Take it again
              </button>
              <Link href="/" className="btn btn-ghost">
                All courses
              </Link>
            </div>
          </div>
          <div className="relative grid size-40 place-items-center md:size-72">
            <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="60" cy="60" r="53" className="fill-deep/60 stroke-white/20" strokeWidth="9" />
              {score > 0 && (
                <circle
                  cx="60"
                  cy="60"
                  r="53"
                  pathLength="100"
                  className="dial fill-none stroke-pop"
                  strokeWidth="9"
                  strokeDasharray={`${percent} 100`}
                />
              )}
            </svg>
            <p className="relative font-display text-4xl font-bold md:text-7xl">{percent}%</p>
          </div>
        </section>
      </div>
      <main className="relative mx-auto -mt-24 w-full max-w-6xl px-5 pb-20 sm:px-8">
        <div className="grid items-start gap-6 md:grid-cols-2">
          <section className="rounded-3xl bg-white p-6 shadow-sheet sm:p-8">
            <h2 className="font-display text-2xl font-bold">Your marked sheet</h2>
            <p className="mt-1 text-soft">Shaded is correct. Press a number to see its correction.</p>
            <div className="mt-6 grid grid-cols-5 justify-items-center gap-3 sm:gap-y-4">
              {rows.map((r) => (
                <a
                  key={r.id}
                  href={`#q${r.n}`}
                  onClick={() => setOnlyMissed(false)}
                  aria-label={`Question ${r.n}, ${r.right ? "correct" : r.mine ? "wrong" : "not answered"}`}
                  className={`grid size-12 place-items-center rounded-full border-[1.5px] font-bold tabular-nums ${
                    r.right ? "border-brand bg-brand text-white" : "border-ring text-brand hover:bg-pick"
                  }`}
                >
                  {r.n}
                </a>
              ))}
            </div>
          </section>
          <section className="rounded-3xl bg-white p-6 shadow-sheet sm:p-8">
            <h2 className="font-display text-2xl font-bold">Topics, weakest first</h2>
            <ul className="mt-5 space-y-3.5">
              {weakest.map((t) => (
                <li key={t.name} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-4">
                  <span className="font-semibold">{t.name}</span>
                  <span className="h-3 overflow-hidden rounded-full bg-pick" aria-hidden>
                    <span className="block h-full rounded-full bg-brand" style={{ width: `${t.share * 100}%` }} />
                  </span>
                  <span className="text-soft tabular-nums">
                    {t.right} of {t.total}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-4xl font-bold">Corrections</h2>
            {missed.length > 0 && missed.length < rows.length && (
              <button className="btn btn-plain" aria-pressed={onlyMissed} onClick={() => setOnlyMissed((v) => !v)}>
                {onlyMissed ? `Show all ${rows.length}` : `Show only the ${missed.length} missed`}
              </button>
            )}
          </div>
          <ol className="mt-5 divide-y divide-line rounded-3xl bg-white px-5 shadow-sheet sm:px-8">
            {(onlyMissed ? missed : rows).map((r) => {
              const Mark = r.right ? Check : r.mine ? X : Minus;
              return (
                <li key={r.id} id={`q${r.n}`} className="flex gap-4 py-6 sm:gap-5">
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full border-[1.5px] ${
                      r.right ? "border-brand bg-brand text-white" : r.mine ? "border-ink bg-ink text-white" : "border-ring text-brand"
                    }`}
                  >
                    <Mark size={18} aria-label={r.right ? "Correct" : r.mine ? "Wrong" : "Not answered"} />
                  </span>
                  <div className="max-w-3xl min-w-0">
                    <h3 className="text-lg font-bold">
                      {r.n}. {r.text}
                    </h3>
                    {!r.right && (
                      <p className="mt-2 text-soft">{r.mine ? `You chose ${optionText(r, r.mine)}` : "You didn't answer this one."}</p>
                    )}
                    <p className="mt-1 font-semibold text-brand">Correct answer: {optionText(r, r.answer)}</p>
                    <p className="mt-1">{r.why}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </main>
    </>
  );
}

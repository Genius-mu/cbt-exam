"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Flag } from "lucide-react";
import type { Course } from "@/data/courses";
import { type Attempt, useExam } from "@/store/exam";

const LETTERS = "ABCD";
const plain =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line bg-white px-4 font-semibold hover:border-brand disabled:opacity-40 disabled:hover:border-line";
const solid =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand px-5 font-semibold text-white hover:bg-deep disabled:opacity-40";

export default function ExamScreen({ course, attempt }: { course: Course; attempt: Attempt }) {
  const update = useExam((s) => s.update);
  const dialog = useRef<HTMLDialogElement>(null);
  const [now, setNow] = useState(() => Date.now());

  const { slug, questions } = course;
  const { at, answers, flags, endsAt } = attempt;
  const question = questions[at];
  const total = questions.length;
  const answered = Object.keys(answers).length;
  const unanswered = total - answered;

  const seconds = Math.max(0, Math.ceil((endsAt - now) / 1000));
  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const timeLeft = Math.min(100, (seconds / (course.minutes * 60)) * 100);
  const low = seconds <= 120;

  const go = (i: number) => update(slug, () => ({ at: Math.min(total - 1, Math.max(0, i)) }));
  const choose = (i: number) => update(slug, (a) => ({ answers: { ...a.answers, [a.at]: i } }));
  const submit = () => update(slug, () => ({ submitted: true }));

  // Countdown, with automatic submission at zero
  useEffect(() => {
    const tick = () => {
      setNow(Date.now());
      if (Date.now() >= endsAt) update(slug, () => ({ submitted: true }));
    };
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [endsAt, slug, update]);

  // Keyboard: A to D answers, N is next, P is previous
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (dialog.current?.open || e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toUpperCase();
      const option = key.length === 1 ? LETTERS.indexOf(key) : -1;
      update(slug, (a) => {
        if (option >= 0 && option < questions[a.at].options.length) return { answers: { ...a.answers, [a.at]: option } };
        if (key === "N") return { at: Math.min(questions.length - 1, a.at + 1) };
        if (key === "P") return { at: Math.max(0, a.at - 1) };
        return {};
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slug, questions, update]);

  function clearAnswer() {
    update(slug, (a) => {
      const rest = { ...a.answers };
      delete rest[a.at];
      return { answers: rest };
    });
  }

  return (
    <>
      <header className="sticky top-0 z-10 bg-brand text-white">
        <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold sm:text-xl">
              {course.code}
              <span className="font-medium max-sm:hidden"> {course.title}</span>
            </h1>
            <p className="truncate text-sm">
              {attempt.name}, {attempt.matric}
            </p>
          </div>
          <p className="shrink-0 text-right text-sm">
            <b className={`block text-3xl leading-none tabular-nums ${low ? "text-flag" : ""}`}>{clock}</b>
            time left
          </p>
        </div>
        {/* The strip drains as time runs out */}
        <div className="h-1.5 bg-deep" aria-hidden>
          <div className={`h-full ${low ? "bg-flag" : "bg-[#c9b1fa]"}`} style={{ width: `${timeLeft}%` }} />
        </div>
      </header>

      <main className="grid flex-1 md:grid-cols-[minmax(0,1fr)_320px]">
        <section className="flex flex-col bg-white px-5 pt-6 sm:px-8 md:pt-9">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-brand">
              Question {at + 1} of {total}
            </h2>
            <button
              className={flags[at] ? `${plain} border-flag bg-flag` : plain}
              aria-pressed={!!flags[at]}
              onClick={() => update(slug, (a) => ({ flags: { ...a.flags, [a.at]: !a.flags[a.at] } }))}
            >
              <Flag size={18} aria-hidden /> {flags[at] ? "Flagged" : "Flag"}
            </button>
          </div>

          <p className="my-6 max-w-2xl text-xl leading-snug font-semibold sm:text-2xl">{question.text}</p>

          <fieldset key={at} className="max-w-3xl space-y-3">
            <legend className="sr-only">Choose one answer</legend>
            {question.options.map((option, i) => (
              <label
                key={option}
                className="group flex min-h-15 cursor-pointer items-center gap-4 rounded-lg border-2 border-line px-4 py-2 text-lg hover:border-brand has-checked:border-brand has-checked:bg-pick has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-flag"
              >
                <input
                  type="radio"
                  name="answer"
                  className="sr-only"
                  checked={answers[at] === i}
                  onChange={() => choose(i)}
                />
                <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-brand font-bold text-brand group-has-checked:bg-brand group-has-checked:text-white">
                  {LETTERS[i]}
                </span>
                {option}
              </label>
            ))}
          </fieldset>

          <div className="sticky bottom-0 mt-auto flex gap-3 bg-white pt-6 pb-5">
            <button className={plain} disabled={at === 0} onClick={() => go(at - 1)}>
              <ChevronLeft size={18} aria-hidden /> Previous
            </button>
            <button className={solid} disabled={at === total - 1} onClick={() => go(at + 1)}>
              Next <ChevronRight size={18} aria-hidden />
            </button>
            <button className={`${plain} ml-auto`} disabled={!(at in answers)} onClick={clearAnswer}>
              Clear
            </button>
          </div>
        </section>

        <aside className="flex flex-col gap-5 border-line px-5 py-6 max-md:border-t md:border-l md:px-7 md:pt-9">
          <div>
            <h2 className="text-lg font-bold">Answer sheet</h2>
            <p className="text-soft">
              {answered} of {total} answered
            </p>
          </div>
          <div className="grid grid-cols-5 justify-items-center gap-3">
            {questions.map((_, i) => {
              const isDone = i in answers;
              return (
                <button
                  key={i}
                  onClick={() => go(i)}
                  aria-current={i === at}
                  aria-label={`Question ${i + 1}, ${isDone ? "answered" : "not answered"}${flags[i] ? ", flagged" : ""}`}
                  className={`relative size-11 rounded-full border-2 border-brand font-bold tabular-nums ${isDone ? "bg-brand text-white" : "bg-white text-brand hover:bg-pick"} ${i === at ? "ring-3 ring-ink ring-offset-2 ring-offset-field" : ""}`}
                >
                  {i + 1}
                  {flags[i] && (
                    <span className="absolute -top-1.5 -right-1.5 size-4.5 rounded-full border-2 border-field bg-flag" />
                  )}
                </button>
              );
            })}
          </div>
          <p className="text-sm text-soft">Shaded means answered. A yellow dot means flagged.</p>
          <p className="text-sm text-soft max-md:hidden">
            Keyboard: A to D to answer, N for next, P for previous.
          </p>
          <button className={`${solid} mt-auto w-full`} onClick={() => dialog.current?.showModal()}>
            Submit exam
          </button>
        </aside>
      </main>

      <dialog
        ref={dialog}
        aria-labelledby="submit-title"
        className="m-auto w-[min(420px,calc(100vw-32px))] rounded-lg bg-white p-6 text-ink backdrop:bg-deep/70"
      >
        <h2 id="submit-title" className="text-2xl font-bold">
          Submit your exam?
        </h2>
        <p className="mt-2">
          {unanswered
            ? `You still have ${unanswered} unanswered question${unanswered > 1 ? "s" : ""}. `
            : "You answered every question. "}
          You can&apos;t change your answers after this.
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button className={plain} onClick={() => dialog.current?.close()}>
            Keep working
          </button>
          <button className={solid} onClick={submit}>
            Submit exam
          </button>
        </div>
      </dialog>
    </>
  );
}

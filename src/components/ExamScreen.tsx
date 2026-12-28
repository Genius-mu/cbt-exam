"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Calculator as CalculatorIcon, ChevronLeft, ChevronRight, Flag, Grid3x3 } from "lucide-react";
import { type Course, type Letter, LETTERS } from "@/data/types";
import { type Attempt, useExam } from "@/store/exam";
import AnswerSheet from "./AnswerSheet";
import Calculator from "./Calculator";
import CourseArt from "./CourseArt";

export default function ExamScreen({ course, attempt }: { course: Course; attempt: Attempt }) {
  const { slug, questions } = course;
  const { order, at, answers, flags, endsAt } = attempt;
  const practice = attempt.mode === "practice";

  const student = useExam((s) => s.student);
  const update = useExam((s) => s.update);
  const submitAttempt = useExam((s) => s.submit);
  const confirm = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const reason = useRef<HTMLDivElement>(null);
  const [calculator, setCalculator] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const total = order.length;
  const id = order[at];
  const question = questions[id];
  const mine = answers[id];
  const revealed = practice && mine !== undefined;
  const unanswered = order.filter((q) => !(q in answers)).length;

  const seconds = endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : 0;
  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const low = !practice && seconds <= 120;
  const strip = practice ? ((total - unanswered) / total) * 100 : (seconds / (course.minutes * 60)) * 100;

  const submit = useCallback(() => {
    submitAttempt(slug);
    window.scrollTo(0, 0);
  }, [slug, submitAttempt]);

  const go = useCallback(
    (position: number) => update(slug, (a) => ({ at: Math.min(a.order.length - 1, Math.max(0, position)) })),
    [slug, update],
  );

  const choose = useCallback(
    (letter: Letter) =>
      update(slug, (a) => {
        const q = a.order[a.at];
        // Practice shows the answer straight away, so the first pick is final.
        if (a.mode === "practice" && q in a.answers) return {};
        return { answers: { ...a.answers, [q]: letter } };
      }),
    [slug, update],
  );

  function clear() {
    update(slug, (a) => {
      const rest = { ...a.answers };
      delete rest[id];
      return { answers: rest };
    });
  }

  // Countdown, with automatic submission at zero
  useEffect(() => {
    if (!endsAt) return;
    const timer = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= endsAt) submit();
    }, 500);
    return () => clearInterval(timer);
  }, [endsAt, submit]);

  // Keyboard: A to D answers, N is next, P is previous
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (confirm.current?.open || sheet.current?.open || e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toUpperCase();
      const letter = LETTERS.find((l) => l === key);
      if (letter) choose(letter);
      else if (key === "N") go(at + 1);
      else if (key === "P") go(at - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [at, choose, go]);

  // Practice: bring the explanation above the buttons once it appears
  useEffect(() => {
    if (revealed) reason.current?.scrollIntoView({ block: "nearest" });
  }, [revealed, id]);

  const finish = practice ? "Finish practice" : "Submit exam";

  return (
    <>
      <header className="cover sticky top-0 z-10 shadow-lg shadow-deep/25">
        <div className="absolute inset-0 overflow-hidden mask-x-from-60%" aria-hidden>
          <CourseArt art={course.theme.art} className="absolute -top-24 left-[42%] h-72 w-auto opacity-50 max-sm:hidden" />
        </div>
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="min-w-0">
            <h1 className="truncate font-display text-2xl font-bold">
              {course.code}
              <span className="font-sans text-lg font-semibold max-md:hidden">&ensp;{course.title}</span>
            </h1>
            <p className="truncate text-sm text-white/85">
              {student.name}, {student.matric}
            </p>
          </div>
          {practice ? (
            <p className="shrink-0 font-semibold">Practice, no clock</p>
          ) : (
            <p className="shrink-0 text-right text-sm text-white/85">
              <b className={`block text-4xl leading-none font-extrabold tabular-nums ${low ? "text-flag" : "text-white"}`}>
                {clock}
              </b>
              time left
            </p>
          )}
        </div>
        {/* Exam: drains with the clock. Practice: fills as you answer. */}
        <div className="relative h-2 bg-black/35" aria-hidden>
          <div className={`h-full ${low ? "bg-flag" : "bg-pop"}`} style={{ width: `${Math.min(100, strip)}%` }} />
        </div>
        <p className="sr-only" role="status">
          {low ? "Two minutes or less left" : ""}
        </p>
      </header>

      <main className="mx-auto grid w-full max-w-6xl relative z-0 flex-1 items-start gap-8 sm:px-8 sm:py-10 md:grid-cols-[minmax(0,1fr)_300px]">
        <section className="flex flex-col bg-white px-5 pt-6 max-sm:min-h-full sm:paper sm:px-10 sm:pt-8 md:min-h-[620px]">
          <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-line pb-5">
            <h2 className="font-display text-xl font-bold text-brand sm:text-2xl">
              Question {at + 1} <span className="font-sans text-base font-semibold text-soft">of {total}</span>
            </h2>
            <div className="flex gap-2">
              <button
                className="btn btn-plain max-sm:px-3.5"
                aria-pressed={calculator}
                onClick={() => setCalculator((c) => !c)}
              >
                <CalculatorIcon size={18} aria-hidden /> <span className="max-sm:sr-only">Calculator</span>
              </button>
              <button
                className={`btn max-sm:px-3.5 ${flags[id] ? "border-[1.5px] border-flag bg-flag" : "btn-plain"}`}
                aria-pressed={!!flags[id]}
                onClick={() => update(slug, (a) => ({ flags: { ...a.flags, [id]: !a.flags[id] } }))}
              >
                <Flag size={18} aria-hidden /> <span className="max-sm:sr-only">Flag</span>
              </button>
            </div>
          </div>

          <p key={`text-${id}`} className="turn my-7 max-w-2xl text-balance text-2xl leading-snug font-bold tracking-tight sm:text-[28px]">{question.text}</p>

          <fieldset key={id} className="space-y-3">
            <legend className="sr-only">Choose one answer</legend>
            {question.options.map((option, i) => {
              const letter = LETTERS[i];
              const right = revealed && letter === question.answer;
              const wrong = revealed && letter === mine && !right;
              return (
                <label
                  key={letter}
                  className={`group flex min-h-15 items-center gap-4 rounded-xl border-2 px-4 py-2.5 text-lg has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-flag ${
                    revealed
                      ? right
                        ? "border-brand bg-pick font-semibold"
                        : "border-line"
                      : "cursor-pointer border-line hover:border-brand has-checked:border-brand has-checked:bg-pick"
                  }`}
                >
                  <input
                    type="radio"
                    name="answer"
                    className="sr-only"
                    checked={mine === letter}
                    disabled={revealed}
                    onChange={() => choose(letter)}
                  />
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] font-bold transition-colors motion-reduce:transition-none ${
                      right || (!revealed && mine === letter)
                        ? "shade border-brand bg-brand text-white"
                        : wrong
                          ? "shade border-ink bg-ink text-white"
                          : "border-ring text-brand"
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="min-w-0 flex-1">{option}</span>
                  {(right || wrong) && <span className="text-base font-bold">{right ? "Correct" : "Your answer"}</span>}
                </label>
              );
            })}
          </fieldset>

          <div role="status" ref={reason} className="scroll-mb-32">
            {revealed && (
              <p className="turn mt-6 rounded-xl bg-pick p-5 text-lg">
                <b>{mine === question.answer ? "You got it." : `The answer is ${question.answer}.`}</b> {question.why}
              </p>
            )}
          </div>

          <div className="sticky bottom-0 mt-auto flex gap-2.5 bg-white pt-6 pb-5 sm:rounded-b-[14px] sm:pb-8">
            <button className="btn btn-plain max-sm:px-3.5" disabled={at === 0} onClick={() => go(at - 1)}>
              <ChevronLeft size={18} aria-hidden /> <span className="max-sm:sr-only">Previous</span>
            </button>
            <button className="btn btn-plain max-md:flex-1 md:hidden" onClick={() => sheet.current?.showModal()}>
              <Grid3x3 size={18} aria-hidden /> Answer sheet
            </button>
            {at < total - 1 ? (
              <button className="btn btn-main" onClick={() => go(at + 1)}>
                Next <ChevronRight size={18} aria-hidden />
              </button>
            ) : (
              <button className="btn btn-main" onClick={() => confirm.current?.showModal()}>
                {practice ? "Finish" : "Submit"}
              </button>
            )}
            {!practice && (
              <button className="btn btn-plain ml-auto max-sm:hidden" disabled={mine === undefined} onClick={clear}>
                Clear answer
              </button>
            )}
          </div>
        </section>

        <aside className="sticky top-28 rounded-2xl bg-white p-6 shadow-sheet max-md:hidden">
          <AnswerSheet attempt={attempt} onPick={go} />
          <p className="mt-2 text-sm text-soft">Keys: A to D to answer, N for next, P for previous.</p>
          <button className="btn btn-main mt-6 w-full" onClick={() => confirm.current?.showModal()}>
            {finish}
          </button>
          <Link href="/" className="mt-2 flex min-h-11 items-center justify-center font-semibold text-brand hover:underline">
            {practice ? "Leave and finish later" : "Leave, clock keeps running"}
          </Link>
        </aside>
      </main>

      {calculator && <Calculator onClose={() => setCalculator(false)} />}

      <dialog
        ref={sheet}
        aria-label="Answer sheet"
        className="mx-auto mt-auto mb-0 max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 text-ink"
      >
        <AnswerSheet
          attempt={attempt}
          onPick={(i) => {
            go(i);
            sheet.current?.close();
          }}
        />
        <div className="mt-6 grid gap-2.5">
          <button
            className="btn btn-main"
            onClick={() => {
              sheet.current?.close();
              confirm.current?.showModal();
            }}
          >
            {finish}
          </button>
          <button className="btn btn-plain" onClick={() => sheet.current?.close()}>
            Back to question {at + 1}
          </button>
        </div>
      </dialog>

      <dialog
        ref={confirm}
        aria-labelledby="confirm-title"
        className="m-auto w-[min(440px,calc(100vw-32px))] rounded-2xl bg-white p-7 text-ink"
      >
        <h2 id="confirm-title" className="font-display text-2xl font-bold">
          {practice ? "Finish this practice?" : "Submit your exam?"}
        </h2>
        <p className="mt-2 text-lg text-soft">
          {unanswered
            ? `You still have ${unanswered} unanswered question${unanswered > 1 ? "s" : ""}. `
            : "You answered every question. "}
          You can&apos;t change your answers after this.
        </p>
        <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
          <button className="btn btn-plain" onClick={() => confirm.current?.close()}>
            Keep working
          </button>
          <button className="btn btn-main" onClick={submit}>
            {finish}
          </button>
        </div>
      </dialog>
    </>
  );
}

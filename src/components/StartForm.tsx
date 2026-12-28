"use client";

import { useState } from "react";
import { BookOpen, Timer } from "lucide-react";
import type { Course } from "@/data/types";
import { type Mode, useExam } from "@/store/exam";
import CourseArt from "./CourseArt";
import TopBar from "./TopBar";

const field =
  "mt-1.5 block h-12 w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-base font-normal hover:border-brand";

export default function StartForm({ course }: { course: Course }) {
  const { student, setStudent, begin } = useExam();
  const [mode, setMode] = useState<Mode>("exam");
  const topics = [...new Set(course.questions.map((q) => q.topic))];

  const modes = [
    {
      value: "exam" as const,
      icon: Timer,
      name: "Timed exam",
      about: `${course.minutes} minutes. The clock keeps running if you leave, and your answers are submitted at zero.`,
    },
    {
      value: "practice" as const,
      icon: BookOpen,
      name: "Practice",
      about: "No clock. You see the right answer and the reason after each question.",
    },
  ];

  function start(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStudent(String(data.get("name")).trim(), String(data.get("matric")).trim());
    begin(course.slug, mode);
    window.scrollTo(0, 0);
  }

  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <div className="cover relative flex flex-col overflow-hidden">
        <CourseArt
          art={course.theme.art}
          className="absolute top-0 -right-20 h-72 w-auto sm:right-0 lg:top-[8%] lg:-right-24 lg:h-[54%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-deep from-25% to-transparent to-75%" aria-hidden />
        <TopBar />
        <div className="relative mt-auto px-5 pt-40 pb-9 sm:px-8 lg:px-14 lg:pb-14">
          <h1 className="font-display text-6xl leading-none font-bold sm:text-7xl xl:text-8xl">{course.code}</h1>
          <p className="mt-4 text-2xl font-bold">{course.title}</p>
          <p className="mt-4 text-lg">{course.questions.length} questions, in a new order each time, on:</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {topics.map((t) => (
              <li key={t} className="rounded-full border border-white/40 px-3.5 py-1 font-semibold">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <main className="relative z-0 m-auto w-full max-w-2xl px-5 py-12 sm:px-8 lg:px-14">
        <form onSubmit={start} className="paper p-6 sm:p-9">
          <fieldset>
            <legend className="font-display text-2xl font-bold">How do you want to take it?</legend>
            <div className="mt-4 grid gap-3">
              {modes.map((m) => (
                <label
                  key={m.value}
                  className="group flex cursor-pointer gap-4 rounded-xl border-2 border-line p-4 hover:border-brand has-checked:border-brand has-checked:bg-pick has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-flag"
                >
                  <input
                    type="radio"
                    name="mode"
                    className="sr-only"
                    checked={mode === m.value}
                    onChange={() => setMode(m.value)}
                  />
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border-[1.5px] border-ring text-brand group-has-checked:border-brand group-has-checked:bg-brand group-has-checked:text-white">
                    <m.icon size={22} aria-hidden />
                  </span>
                  <span>
                    <b className="block text-lg">{m.name}</b>
                    <span className="text-soft">{m.about}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="font-semibold">
              Full name
              <input name="name" required pattern=".*\S.*" defaultValue={student.name} autoComplete="name" className={field} />
            </label>
            <label className="font-semibold">
              Matric number
              <input
                name="matric"
                required
                pattern=".*\S.*"
                defaultValue={student.matric}
                autoComplete="off"
                className={field}
              />
            </label>
          </div>
          <button className="btn btn-main mt-8 min-h-14 w-full text-lg">{mode === "exam" ? "Start exam" : "Start practice"}</button>
        </form>
      </main>
    </div>
  );
}

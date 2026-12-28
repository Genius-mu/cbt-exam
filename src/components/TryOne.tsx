"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { courses } from "@/data/courses";
import { type Letter, LETTERS } from "@/data/types";

// One question from each course: [course, question number]
const SAMPLES = [
  [0, 16],
  [1, 5],
  [2, 15],
  [3, 2],
].map(([c, q]) => ({ code: courses[c].code, ...courses[c].questions[q - 1] }));

/** The question paper on the home page. It really works. */
export default function TryOne() {
  const [at, setAt] = useState(0);
  const [mine, setMine] = useState<Letter | null>(null);
  const q = SAMPLES[at];

  return (
    <div className="relative z-0 lg:rotate-[1.6deg]">
      <section aria-label="Try a question" className="paper px-5 pt-5 pb-6 text-ink sm:px-8 sm:pt-7">
        <div className="flex items-center justify-between border-b-2 border-dashed border-line pb-4">
          <p className="font-display text-lg font-bold text-brand">{q.code}</p>
          <p className="text-soft">Try this one</p>
        </div>
        <div key={at} className="turn">
          <h2 className="mt-5 min-h-[3.9em] text-xl leading-snug font-bold sm:min-h-[2.8em]">{q.text}</h2>
          <div className="mt-4 grid gap-2">
            {q.options.map((option, i) => {
              const letter = LETTERS[i];
              const right = mine !== null && letter === q.answer;
              const wrong = mine === letter && !right;
              return (
                <button
                  key={letter}
                  disabled={mine !== null}
                  onClick={() => setMine(letter)}
                  className={`flex min-h-13 items-center gap-3.5 rounded-xl px-2.5 py-1.5 text-left ${right ? "bg-pick font-bold" : "enabled:hover:bg-pick"}`}
                >
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full border-[1.5px] font-bold ${
                      right ? "shade border-brand bg-brand text-white" : wrong ? "shade border-ink bg-ink text-white" : "border-ring text-brand"
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="min-w-0 flex-1">{option}</span>
                  {right && <span className="pr-1">Correct</span>}
                  {wrong && <span className="pr-1 font-bold">Your pick</span>}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-4 flex min-h-24 items-end justify-between gap-5 border-t border-line pt-4">
          <p role="status" className="self-start text-soft">
            {mine ? q.why : "Shade a bubble to see if you're right."}
          </p>
          {mine && (
            <button
              className="btn btn-main shrink-0"
              onClick={() => {
                setMine(null);
                setAt((at + 1) % SAMPLES.length);
              }}
            >
              Another <ChevronRight size={18} aria-hidden />
            </button>
          )}
        </div>
      </section>
      <svg
        viewBox="0 0 300 40"
        className="pointer-events-none absolute -right-24 -bottom-9 w-72 rotate-[-24deg] drop-shadow-[0_14px_10px_rgb(20_4_50/0.45)] max-xl:hidden"
        aria-hidden
      >
        <path d="M0 20L44 4V36Z" fill="#f3d9b5" />
        <path d="M0 20L15 14.5V25.5Z" fill="#2a1840" />
        <path d="M44 4H250V15H44Z" fill="#ffd766" />
        <path d="M44 15H250V26H44Z" fill="#ffc53d" />
        <path d="M44 26H250V36H44Z" fill="#dd9d17" />
        <path d="M250 4H272V36H250Z" fill="#cfc5e0" />
        <path d="M256 4H259V36H256ZM264 4H267V36H264Z" fill="#9d8fb8" />
        <path d="M272 4H290Q299 4 299 13V27Q299 36 290 36H272Z" fill="#f08bb5" />
      </svg>
    </div>
  );
}

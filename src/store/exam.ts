import { create } from "zustand";
import { persist } from "zustand/middleware";
import { findCourse } from "@/data/courses";
import type { Letter } from "@/data/types";

export type Mode = "exam" | "practice";

export type Attempt = {
  mode: Mode;
  /** Question indexes in the order this student sees them */
  order: number[];
  /** Position in `order` */
  at: number;
  /** Keyed by question index, not by position */
  answers: Record<number, Letter>;
  flags: Record<number, boolean>;
  startedAt: number;
  /** null in practice mode, which has no clock */
  endsAt: number | null;
  submittedAt: number | null;
};

export type Result = { slug: string; score: number; total: number; when: number };

type ExamStore = {
  student: { name: string; matric: string };
  attempts: Record<string, Attempt>;
  /** Finished timed exams, newest first */
  results: Result[];
  setStudent: (name: string, matric: string) => void;
  begin: (slug: string, mode: Mode, only?: number[]) => void;
  update: (slug: string, change: (a: Attempt) => Partial<Attempt>) => void;
  submit: (slug: string) => void;
  reset: (slug: string) => void;
};

function shuffle(list: number[]) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Saved in the browser, so a refresh or a dead battery doesn't lose the exam.
export const useExam = create<ExamStore>()(
  persist(
    (set) => ({
      student: { name: "", matric: "" },
      attempts: {},
      results: [],
      setStudent: (name, matric) => set({ student: { name, matric } }),
      begin: (slug, mode, only) =>
        set((s) => {
          const course = findCourse(slug);
          if (!course) return s;
          const now = Date.now();
          const attempt: Attempt = {
            mode,
            order: shuffle(only ?? course.questions.map((_, i) => i)),
            at: 0,
            answers: {},
            flags: {},
            startedAt: now,
            endsAt: mode === "exam" ? now + course.minutes * 60_000 : null,
            submittedAt: null,
          };
          return { attempts: { ...s.attempts, [slug]: attempt } };
        }),
      update: (slug, change) =>
        set((s) => {
          const a = s.attempts[slug];
          if (!a || a.submittedAt) return s;
          return { attempts: { ...s.attempts, [slug]: { ...a, ...change(a) } } };
        }),
      submit: (slug) =>
        set((s) => {
          const a = s.attempts[slug];
          const course = findCourse(slug);
          if (!a || a.submittedAt || !course) return s;
          const when = Math.min(Date.now(), a.endsAt ?? Infinity);
          const score = a.order.filter((q) => a.answers[q] === course.questions[q].answer).length;
          return {
            attempts: { ...s.attempts, [slug]: { ...a, submittedAt: when } },
            results:
              a.mode === "exam"
                ? [{ slug, score, total: a.order.length, when }, ...s.results].slice(0, 50)
                : s.results,
          };
        }),
      reset: (slug) =>
        set((s) => {
          const attempts = { ...s.attempts };
          delete attempts[slug];
          return { attempts };
        }),
    }),
    // A new name, so exams saved by the first version are ignored, not misread.
    { name: "department-cbt-2" },
  ),
);

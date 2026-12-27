import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Attempt = {
  name: string;
  matric: string;
  at: number;
  answers: Record<number, number>;
  flags: Record<number, boolean>;
  endsAt: number;
  submitted: boolean;
};

type ExamStore = {
  attempts: Record<string, Attempt>;
  begin: (slug: string, name: string, matric: string, minutes: number) => void;
  update: (slug: string, change: (a: Attempt) => Partial<Attempt>) => void;
  reset: (slug: string) => void;
};

// Saved in the browser, so a refresh or a dead battery doesn't lose the exam.
export const useExam = create<ExamStore>()(
  persist(
    (set) => ({
      attempts: {},
      begin: (slug, name, matric, minutes) =>
        set((s) => ({
          attempts: {
            ...s.attempts,
            [slug]: {
              name,
              matric,
              at: 0,
              answers: {},
              flags: {},
              endsAt: Date.now() + minutes * 60_000,
              submitted: false,
            },
          },
        })),
      update: (slug, change) =>
        set((s) => {
          const a = s.attempts[slug];
          if (!a || a.submitted) return s;
          return { attempts: { ...s.attempts, [slug]: { ...a, ...change(a) } } };
        }),
      reset: (slug) =>
        set((s) => {
          const attempts = { ...s.attempts };
          delete attempts[slug];
          return { attempts };
        }),
    }),
    { name: "department-cbt" },
  ),
);

export const LETTERS = ["A", "B", "C", "D"] as const;
export type Letter = (typeof LETTERS)[number];

export type Question = {
  /** Groups questions in the results, for example "Motion" */
  topic: string;
  text: string;
  options: [string, string, string, string];
  answer: Letter;
  /** One or two sentences shown in the corrections and in practice mode */
  why: string;
};

/** Each course has its own cover drawing and colours. All of them stay in the purple family. */
export type Theme = {
  art: "pendulum" | "rose" | "molecule" | "bits";
  /** Buttons and shaded bubbles */
  main: string;
  /** Covers and headers */
  deep: string;
  /** Selected options */
  tint: string;
  /** Page background */
  field: string;
  /** Highlight on the cover */
  pop: string;
};

export type Course = {
  /** Used in the link, so keep it lowercase with no spaces */
  slug: string;
  code: string;
  title: string;
  /** Time limit for the timed exam */
  minutes: number;
  theme: Theme;
  questions: Question[];
};

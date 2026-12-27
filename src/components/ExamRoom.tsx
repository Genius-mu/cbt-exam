"use client";

import { useSyncExternalStore } from "react";
import type { Course } from "@/data/courses";
import { useExam } from "@/store/exam";
import ExamScreen from "./ExamScreen";
import Results from "./Results";
import StartForm from "./StartForm";

const noop = () => () => {};

/** Decides which of the three screens to show for a course. */
export default function ExamRoom({ course }: { course: Course }) {
  // The saved exam only exists in the browser, so wait for it before drawing.
  const inBrowser = useSyncExternalStore(noop, () => true, () => false);
  const attempt = useExam((s) => s.attempts[course.slug]);

  if (!inBrowser) return <p className="p-10 text-soft">Loading exam</p>;
  if (!attempt) return <StartForm course={course} />;
  if (attempt.submitted) return <Results course={course} attempt={attempt} />;
  return <ExamScreen course={course} attempt={attempt} />;
}

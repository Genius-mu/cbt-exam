"use client";

import { findCourse } from "@/data/courses";
import { themeStyle } from "@/lib/themeStyle";
import { useInBrowser } from "@/lib/useInBrowser";
import { useExam } from "@/store/exam";
import ExamScreen from "./ExamScreen";
import Results from "./Results";
import StartForm from "./StartForm";

/** Decides which of the three screens to show for a course. */
export default function ExamRoom({ slug }: { slug: string }) {
  const inBrowser = useInBrowser();
  const attempt = useExam((s) => s.attempts[slug]);
  const course = findCourse(slug);
  if (!course) return null;

  return (
    <div style={themeStyle(course.theme)} className="flex flex-1 flex-col bg-field">
      {!inBrowser ? (
        <p className="cover grid flex-1 place-content-center font-display text-4xl font-bold">{course.code}</p>
      ) : !attempt ? (
        <StartForm course={course} />
      ) : attempt.submittedAt ? (
        <Results course={course} attempt={attempt} />
      ) : (
        <ExamScreen key={attempt.startedAt} course={course} attempt={attempt} />
      )}
    </div>
  );
}

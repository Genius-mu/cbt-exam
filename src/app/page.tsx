import Link from "next/link";
import { courses } from "@/data/courses";

export default function Home() {
  return (
    <>
      <header className="bg-brand px-5 pt-14 pb-20 text-white sm:px-10">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold sm:text-5xl">Pick a course</h1>
          <p className="mt-3 max-w-xl text-lg">
            Practise year one courses in a timed CBT, then see your score and corrections.
          </p>
        </div>
      </header>
      <main className="mx-auto -mt-10 w-full max-w-[61rem] px-5 pb-16 sm:px-10">
        <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
          {courses.map((c) => (
            <li key={c.slug} className="flex flex-wrap items-center gap-x-6 gap-y-4 p-5 sm:p-7">
              <div className="min-w-0 flex-1 basis-56">
                <h2 className="text-2xl font-bold">{c.code}</h2>
                <p className="text-soft">{c.title}</p>
              </div>
              <p className="text-soft">
                {c.questions.length} questions in {c.minutes} minutes
              </p>
              <Link
                href={`/exam/${c.slug}`}
                className="rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-deep"
              >
                Take quiz
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

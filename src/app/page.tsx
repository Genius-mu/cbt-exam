import CourseList from "@/components/CourseList";
import Progress from "@/components/Progress";
import TopBar from "@/components/TopBar";
import TryOne from "@/components/TryOne";

export default function Home() {
  return (
    <>
      <div className="cover relative overflow-hidden">
        {/* Blank answer bubbles, fading out to the left */}
        <svg className="absolute inset-0 size-full mask-l-from-40% mask-l-to-95%" aria-hidden>
          <pattern id="bubbles" width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="22" cy="22" r="14" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="1.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#bubbles)" />
        </svg>
        <TopBar />
        <section className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-12 pb-20 sm:px-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16 lg:pt-14 lg:pb-28">
          <div>
            <h1 className="font-display text-5xl leading-[1.06] font-bold sm:text-6xl">
              <span className="block">Sit the exam</span> before the exam
            </h1>
            <p className="mt-6 max-w-lg text-xl">
              Timed CBT practice for year one courses. Race the clock, get marked at once, and see why each answer is right.
            </p>
            <a href="#courses" className="btn btn-pop mt-9 min-h-14 px-8 text-lg">
              Pick a course
            </a>
          </div>
          <TryOne />
        </section>
      </div>
      <main id="courses" className="mx-auto w-full max-w-6xl flex-1 px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="mb-8 font-display text-4xl font-bold sm:text-5xl">Choose your paper</h2>
        <CourseList />
        <Progress />
      </main>
      <footer className="bg-deep text-white">
        <p className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          Student-made practice, not an official university exam. Your answers and scores stay in this browser.
        </p>
      </footer>
    </>
  );
}

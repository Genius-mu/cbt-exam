# Department CBT

Next.js, TypeScript, Tailwind CSS, Zustand, Lucide icons, and the Figtree and Besley fonts.

## Run it

Needs Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000

## Where things are

- `src/data/phy101.ts` and the other course files: questions, answers and explanations
- `src/data/courses.ts`: the course list, time limits and course colours
- `src/components/CourseArt.tsx`: the drawing on each course cover
- `src/app/globals.css`: site colours, font and button styles
- `src/app/page.tsx`: home page
- `src/components/StartForm.tsx`: timed exam or practice, name and matric number
- `src/components/ExamScreen.tsx`: the live exam
- `src/components/Results.tsx`: score, topic breakdown and corrections
- `src/store/exam.ts`: saves exams and scores in the browser

## Add a course

1. Copy `src/data/phy101.ts` to a new file and change the questions.
2. Import it in `src/data/courses.ts` and add one entry to the list. Give it a theme:
   reuse one, or make a new one with your own colours.

## Before using it for graded exams

The correct answers are sent to the browser, so a student can find them.
That is fine for practice. For real marks, move questions and marking to a
server and database first.

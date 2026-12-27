# Department CBT

Next.js, TypeScript, Tailwind CSS, Zustand, Lucide icons and the Figtree font.

## Run it

Needs Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000

## Where things are

- `src/data/courses.ts`: courses, questions, answers and time limits
- `src/app/globals.css`: colours and font
- `src/app/page.tsx`: course list
- `src/components/StartForm.tsx`: name and matric number
- `src/components/ExamScreen.tsx`: the live exam
- `src/components/Results.tsx`: score and corrections
- `src/store/exam.ts`: saves the exam in the browser

## Before using it for graded exams

The correct answers are sent to the browser, so a student can find them.
That is fine for practice. For real marks, move questions and marking to a
server and database first.

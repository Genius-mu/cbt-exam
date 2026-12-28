import type { Attempt } from "@/store/exam";

export default function AnswerSheet({ attempt, onPick }: { attempt: Attempt; onPick: (position: number) => void }) {
  const { order, answers, flags, at } = attempt;
  const done = order.filter((q) => q in answers).length;

  return (
    <div>
      <h2 className="font-display text-xl font-bold">Answer sheet</h2>
      <p className="text-soft">
        {done} of {order.length} answered
      </p>
      <div className="mt-5 grid grid-cols-5 justify-items-center gap-3">
        {order.map((q, i) => (
          <button
            key={q}
            onClick={() => onPick(i)}
            aria-current={i === at}
            aria-label={`Question ${i + 1}, ${q in answers ? "answered" : "not answered"}${flags[q] ? ", flagged" : ""}`}
            className={`relative size-11 rounded-full border-[1.5px] font-bold tabular-nums transition-colors motion-reduce:transition-none ${
              q in answers ? "shade border-brand bg-brand text-white" : "border-ring bg-white text-brand hover:bg-pick"
            } ${i === at ? "ring-3 ring-ink ring-offset-2" : ""}`}
          >
            {i + 1}
            {flags[q] && <span className="absolute -top-1 -right-1 size-4 rounded-full border-2 border-white bg-flag" />}
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm text-soft">Shaded means answered. A yellow dot means flagged.</p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { calculate } from "@/lib/calculate";

const KEYS = [
  "sin", "cos", "tan", "(", ")",
  "log", "ln", "√", "^", "π",
  "7", "8", "9", "÷", "Del",
  "4", "5", "6", "×", "C",
  "1", "2", "3", "-", "Ans",
  "0", ".", "+", "=",
];
const SPOKEN: Record<string, string> = {
  "√": "square root", "^": "to the power of", "÷": "divide", "×": "multiply", "-": "minus", "+": "plus",
  "=": "equals", Del: "delete", C: "clear", Ans: "last answer", π: "pi",
};

export default function Calculator({ onClose }: { onClose: () => void }) {
  const [sum, setSum] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [last, setLast] = useState("0");
  const [failed, setFailed] = useState(false);

  // Brackets keep -3 squared as 9, not -9
  const wrap = (n: string) => (n.startsWith("-") ? `(${n})` : n);

  function press(key: string) {
    setFailed(false);
    if (key === "C") {
      setSum("");
      setAnswer(null);
    } else if (key === "Del") {
      setAnswer(null);
      setSum((s) => s.replace(/(sin\(|cos\(|tan\(|log\(|ln\(|√\(|.)$/, ""));
    } else if (key === "=") {
      try {
        const n = String(calculate(sum));
        setAnswer(n);
        setLast(n);
      } catch {
        setAnswer(null);
        setFailed(true);
      }
    } else {
      const text = key === "Ans" ? wrap(last) : /^(sin|cos|tan|log|ln|√)$/.test(key) ? `${key}(` : key;
      // After an answer, an operator carries on from it and anything else starts again.
      const base = answer === null ? sum : /^[-+×÷^]$/.test(key) ? wrap(answer) : "";
      setAnswer(null);
      setSum(base + text);
    }
  }

  return (
    <section
      aria-label="Calculator"
      className="fixed inset-x-3 bottom-24 z-20 rounded-2xl border border-ring bg-white p-4 shadow-sheet sm:left-auto sm:right-6 sm:w-80 md:bottom-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display font-bold">
          Calculator <span className="font-normal text-soft">in degrees</span>
        </h2>
        <button onClick={onClose} aria-label="Close calculator" className="grid size-11 place-items-center rounded-lg hover:bg-pick">
          <X size={20} aria-hidden />
        </button>
      </div>
      <div className="mt-1 rounded-lg bg-field px-3 py-2 text-right" aria-live="polite">
        <p className="min-h-6 text-soft [overflow-wrap:anywhere]">{sum}</p>
        <p className={`min-h-9 text-2xl font-bold tabular-nums [overflow-wrap:anywhere] ${failed ? "text-lg" : ""}`}>
          {failed ? "Check the sum" : (answer ?? "")}
        </p>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {KEYS.map((k) => (
          <button
            key={k}
            onClick={() => press(k)}
            aria-label={SPOKEN[k]}
            className={`h-11 rounded-lg font-semibold ${
              k === "=" ? "col-span-2 bg-brand text-white hover:bg-deep" : /^[\d.]$/.test(k) ? "bg-pick hover:bg-line" : "bg-field text-brand hover:bg-line"
            }`}
          >
            {k}
          </button>
        ))}
      </div>
    </section>
  );
}

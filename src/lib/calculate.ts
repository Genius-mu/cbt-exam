// Turns rounding leftovers such as cos 90 = 6e-17 into 0
const tidy = (x: number) => (Math.abs(x) < 1e-14 ? 0 : x);

const FUNCTIONS: Record<string, (x: number) => number> = {
  "√": Math.sqrt,
  sin: (x) => tidy(Math.sin((x * Math.PI) / 180)),
  cos: (x) => tidy(Math.cos((x * Math.PI) / 180)),
  tan: (x) => (Math.abs(x % 180) === 90 ? NaN : tidy(Math.tan((x * Math.PI) / 180))),
  log: Math.log10,
  ln: Math.log,
};

/** Works out a typed sum without eval. Angles are in degrees. Throws if the sum is incomplete. */
export function calculate(sum: string): number {
  const tokens = sum.match(/\d+\.?\d*(?:e[+-]?\d+)?|\.\d+|sin|cos|tan|log|ln|[-+×÷^()√π]/g) ?? [];
  let i = 0;

  function add(): number {
    let left = multiply();
    while (tokens[i] === "+" || tokens[i] === "-") left = tokens[i++] === "+" ? left + multiply() : left - multiply();
    return left;
  }
  function multiply(): number {
    let left = sign();
    for (;;) {
      const t = tokens[i];
      if (t === "×") {
        i++;
        left *= sign();
      } else if (t === "÷") {
        i++;
        left /= sign();
      } else if (t !== undefined && !"+-^)".includes(t)) {
        left *= power(); // 2π and 3(4) mean multiply
      } else return left;
    }
  }
  function sign(): number {
    if (tokens[i] !== "-") return power();
    i++;
    return -sign();
  }
  function power(): number {
    const base = value();
    if (tokens[i] !== "^") return base;
    i++;
    return base ** sign();
  }
  function value(): number {
    const t = tokens[i++];
    if (t === undefined) throw new Error("Incomplete");
    if (t === "π") return Math.PI;
    if (t in FUNCTIONS) return FUNCTIONS[t](value());
    if (t === "(") {
      const inside = add();
      if (tokens[i] === ")") i++;
      return inside;
    }
    const n = Number(t);
    if (Number.isNaN(n)) throw new Error("Not a number");
    return n;
  }

  const answer = add();
  if (i < tokens.length || !Number.isFinite(answer)) throw new Error("No answer");
  return Number(answer.toPrecision(10));
}

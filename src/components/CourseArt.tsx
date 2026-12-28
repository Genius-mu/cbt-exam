import type { Theme } from "@/data/types";

const n = (x: number) => Number(x.toFixed(1));

/** A pendulum caught at nine moments of one swing */
function Pendulum() {
  const length = 240;
  const swings = [53, 47, 38, 27, 14, 1, -12, -23, -32];
  const end = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return [n(200 + length * Math.sin(a)), n(-30 + length * Math.cos(a))];
  };
  const [ax, ay] = end(-60);
  const [bx, by] = end(60);
  return (
    <>
      <path d={`M${ax} ${ay}A${length} ${length} 0 0 0 ${bx} ${by}`} fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      {swings.map((deg, i) => {
        const [x, y] = end(deg);
        const last = i === swings.length - 1;
        const seen = 0.12 + i * 0.07;
        return (
          <g key={deg}>
            <path d={`M200 -30L${x} ${y}`} stroke="#fff" strokeOpacity={last ? 0.95 : n(seen * 10) / 10} strokeWidth={last ? 2.5 : 1.5} />
            <circle cx={x} cy={y} r="25" fill={last ? "var(--color-pop)" : "#fff"} fillOpacity={last ? 1 : n(seen * 10) / 10} />
            {last && <circle cx={x - 8} cy={y - 9} r="6" fill="#fff" fillOpacity=".7" />}
          </g>
        );
      })}
    </>
  );
}

/** Rose curves, r = cos(5θ/2), drawn at shrinking sizes */
function Rose() {
  const curve = (size: number) => {
    let d = "";
    for (let i = 0; i <= 360; i++) {
      const t = (i / 360) * 4 * Math.PI;
      const r = size * Math.cos(2.5 * t);
      d += `${i ? "L" : "M"}${n(200 + r * Math.cos(t))} ${n(150 + r * Math.sin(t))}`;
    }
    return d;
  };
  return (
    <>
      {[168, 146, 124, 102, 80, 58].map((size, i) => (
        <path key={size} d={curve(size)} fill="none" stroke={i === 2 ? "var(--color-pop)" : "#fff"} strokeOpacity={i === 2 ? 1 : 0.22 + i * 0.09} strokeWidth={i === 2 ? 2.5 : 1.5} />
      ))}
      <circle cx="200" cy="150" r="6" fill="var(--color-pop)" />
    </>
  );
}

/** Methane, one carbon and four hydrogens */
function Molecule() {
  const atoms = [
    [200, 38, 30],
    [88, 196, 34],
    [318, 178, 32],
    [218, 262, 40],
  ];
  return (
    <>
      {[0, 60, 120].map((deg) => (
        <ellipse key={deg} cx="200" cy="150" rx="178" ry="62" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="1.5" transform={`rotate(${deg} 200 150)`} />
      ))}
      {atoms.map(([x, y]) => (
        <path key={x} d={`M200 150L${x} ${y}`} stroke="#fff" strokeOpacity=".75" strokeWidth="11" strokeLinecap="round" />
      ))}
      <circle cx="200" cy="150" r="54" fill="var(--color-pop)" />
      <circle cx="181" cy="129" r="13" fill="#fff" fillOpacity=".65" />
      {atoms.map(([x, y, r]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} fill="#fff" />
          <path d={`M${x + r} ${y}A${r} ${r} 0 0 1 ${x - r} ${y}A${n(r * 1.25)} ${n(r * 1.25)} 0 0 0 ${x + r} ${y}`} fill="var(--color-brand)" fillOpacity=".22" />
        </g>
      ))}
    </>
  );
}

/** The letters "COS 101" in ASCII, one row for each character */
function Bits() {
  const rows = [..."COS 101"].map((c) => c.charCodeAt(0).toString(2).padStart(8, "0"));
  return (
    <>
      {rows.flatMap((row, y) =>
        [...row].map((bit, x) => (
          <rect
            key={`${x}-${y}`}
            x={42 + x * 40}
            y={12 + y * 40}
            width="33"
            height="33"
            rx="8"
            fill={bit === "1" ? (y === 1 ? "var(--color-pop)" : "#fff") : "#fff"}
            fillOpacity={bit === "0" ? 0.09 : y === 1 ? 1 : 0.35 + ((x + y) % 4) * 0.15}
          />
        )),
      )}
    </>
  );
}

const DRAWINGS = { pendulum: Pendulum, rose: Rose, molecule: Molecule, bits: Bits };

export default function CourseArt({ art, className = "" }: { art: Theme["art"]; className?: string }) {
  const Drawing = DRAWINGS[art];
  return (
    <svg viewBox="0 0 400 300" className={className} preserveAspectRatio="xMidYMid meet" overflow="visible" aria-hidden>
      <Drawing />
    </svg>
  );
}

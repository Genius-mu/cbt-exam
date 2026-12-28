import Link from "next/link";

/** Sits on a coloured cover, so everything in it is white. */
export default function TopBar() {
  return (
    <header className="relative mx-auto w-full max-w-6xl px-5 pt-5 text-white sm:px-8">
      <Link href="/" className="inline-flex min-h-11 items-center gap-3 font-display text-lg font-bold">
        <svg viewBox="0 0 32 32" className="size-9" aria-hidden>
          <rect width="32" height="32" rx="9" fill="#fff" />
          <g className="fill-none stroke-brand" strokeWidth="2">
            <circle cx="10" cy="10" r="4" />
            <circle cx="22" cy="22" r="4" />
          </g>
          <circle cx="22" cy="10" r="5" className="fill-flag" />
          <circle cx="10" cy="22" r="5" className="fill-brand" />
        </svg>
        Department CBT
      </Link>
    </header>
  );
}

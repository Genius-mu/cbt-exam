import type { CSSProperties } from "react";
import type { Theme } from "@/data/types";

/** Put on a wrapper to give everything inside it the course's colours. */
export const themeStyle = (t: Theme) =>
  ({
    "--color-brand": t.main,
    "--color-deep": t.deep,
    "--color-pick": t.tint,
    "--color-field": t.field,
    "--color-pop": t.pop,
  }) as CSSProperties;

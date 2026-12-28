import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False on the server and on first paint, true after. Saved exams only exist in the browser. */
export const useInBrowser = () => useSyncExternalStore(subscribe, () => true, () => false);

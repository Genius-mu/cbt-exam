import { chm101 } from "./chm101";
import { cos101 } from "./cos101";
import { mth101 } from "./mth101";
import { phy101 } from "./phy101";
import type { Course, Theme } from "./types";

const violet: Theme = { art: "pendulum", main: "#5b21b6", deep: "#35107a", tint: "#efe8fd", field: "#f3eefd", pop: "#ffc53d" };
const indigo: Theme = { art: "rose", main: "#3d35c9", deep: "#201a80", tint: "#e9e9fe", field: "#efeffd", pop: "#7fe3f0" };
const plum: Theme = { art: "molecule", main: "#9c1f8a", deep: "#5c0e55", tint: "#fbe8f7", field: "#faeff8", pop: "#ffb38a" };
const aubergine: Theme = { art: "bits", main: "#6b2a86", deep: "#2c1040", tint: "#f4e8f9", field: "#f6f0f9", pop: "#a6f0c6" };

// To add a course: copy one of the question files, then add one entry here.
export const courses: Course[] = [
  { slug: "phy101", code: "PHY 101", title: "General Physics I", minutes: 15, theme: violet, questions: phy101 },
  { slug: "mth101", code: "MTH 101", title: "Elementary Mathematics I", minutes: 20, theme: indigo, questions: mth101 },
  { slug: "chm101", code: "CHM 101", title: "General Chemistry I", minutes: 12, theme: plum, questions: chm101 },
  { slug: "cos101", code: "COS 101", title: "Introduction to Computing Sciences", minutes: 10, theme: aubergine, questions: cos101 },
];

export const findCourse = (slug: string) => courses.find((c) => c.slug === slug);

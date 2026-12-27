export type Question = {
  text: string;
  options: string[];
  /** Position of the correct option: 0 = A, 1 = B, 2 = C, 3 = D */
  answer: number;
};

export type Course = {
  /** Used in the link, so keep it lowercase with no spaces */
  slug: string;
  code: string;
  title: string;
  minutes: number;
  questions: Question[];
};

// Sample questions. Check them against the syllabus before students use them.
const phy101: Question[] = [
  {
    text: "What are the dimensions of force?",
    options: ["MLT⁻¹", "MLT⁻²", "ML²T⁻²", "ML⁻¹T⁻²"],
    answer: 1,
  },
  {
    text: "Which of these is a vector quantity?",
    options: ["Speed", "Energy", "Displacement", "Mass"],
    answer: 2,
  },
  {
    text: "A car starts from rest and accelerates at 2 m/s² for 5 s. How far does it travel?",
    options: ["10 m", "20 m", "25 m", "50 m"],
    answer: 2,
  },
  {
    text: "What does the slope of a velocity–time graph give?",
    options: ["Distance", "Acceleration", "Momentum", "Power"],
    answer: 1,
  },
  {
    text: "A ball is thrown straight up at 20 m/s. Taking g = 10 m/s², what maximum height does it reach?",
    options: ["10 m", "20 m", "30 m", "40 m"],
    answer: 1,
  },
  {
    text: "A net force of 20 N acts on a 5 kg body. What is its acceleration?",
    options: ["0.25 m/s²", "4 m/s²", "15 m/s²", "100 m/s²"],
    answer: 1,
  },
  {
    text: "Ignoring air resistance, at what launch angle does a projectile on level ground have its greatest range?",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
  },
  {
    text: "What is the kinetic energy of a 2 kg body moving at 3 m/s?",
    options: ["3 J", "6 J", "9 J", "18 J"],
    answer: 2,
  },
  {
    text: "A 10 N force acts at 60° to the direction of motion. How much work does it do over 4 m?",
    options: ["20 J", "34.6 J", "40 J", "80 J"],
    answer: 0,
  },
  {
    text: "Which is the SI unit of momentum?",
    options: ["N/s", "kg m/s", "kg m/s²", "J s"],
    answer: 1,
  },
  {
    text: "A machine does 1000 J of work in 20 s. What is its power?",
    options: ["20 W", "50 W", "200 W", "20 000 W"],
    answer: 1,
  },
  {
    text: "In a perfectly inelastic collision in an isolated system, which quantity is conserved?",
    options: ["Kinetic energy only", "Momentum only", "Both momentum and kinetic energy", "Neither momentum nor kinetic energy"],
    answer: 1,
  },
  {
    text: "A body moves at 4 m/s in a circle of radius 2 m. What is its centripetal acceleration?",
    options: ["2 m/s²", "4 m/s²", "8 m/s²", "32 m/s²"],
    answer: 2,
  },
  {
    text: "When the net external torque on a system is zero, what stays constant?",
    options: ["Angular momentum", "Moment of inertia", "Angular acceleration", "Rotational kinetic energy"],
    answer: 0,
  },
  {
    text: "A 10 N force stretches a spring by 0.05 m. What is the spring constant?",
    options: ["0.5 N/m", "2 N/m", "50 N/m", "200 N/m"],
    answer: 3,
  },
  {
    text: "The length of a simple pendulum is made four times longer. What happens to its period?",
    options: ["It halves", "It stays the same", "It doubles", "It becomes four times longer"],
    answer: 2,
  },
  {
    text: "What is the approximate escape speed from the Earth's surface?",
    options: ["7.9 km/s", "9.8 km/s", "11.2 km/s", "15.0 km/s"],
    answer: 2,
  },
  {
    text: "The distance between two masses is doubled. The gravitational force between them becomes",
    options: ["one quarter as large", "half as large", "twice as large", "four times as large"],
    answer: 0,
  },
  {
    text: "What is the moment of inertia of a uniform solid disc about its central axis, perpendicular to the disc?",
    options: ["MR²", "½MR²", "⅖MR²", "¼MR²"],
    answer: 1,
  },
  {
    text: "What pressure does 5 m of water add? Take density = 1000 kg/m³ and g = 10 m/s².",
    options: ["500 Pa", "5 000 Pa", "50 000 Pa", "500 000 Pa"],
    answer: 2,
  },
];

const mth101: Question[] = [
  {
    text: "Simplify 2³ × 2⁴.",
    options: ["2⁷", "2¹²", "4⁷", "4¹²"],
    answer: 0,
  },
  {
    text: "What are the roots of x² − 5x + 6 = 0?",
    options: ["1 and 6", "2 and 3", "−2 and −3", "−1 and −6"],
    answer: 1,
  },
  {
    text: "What is log₁₀ 1000?",
    options: ["2", "3", "10", "100"],
    answer: 1,
  },
  {
    text: "How many subsets does a set with 4 elements have?",
    options: ["4", "8", "16", "24"],
    answer: 2,
  },
  {
    text: "What is the 10th term of the sequence 3, 7, 11, …?",
    options: ["36", "39", "40", "43"],
    answer: 1,
  },
  {
    text: "If f(x) = 2x + 3, what is f⁻¹(x)?",
    options: ["(x − 3)/2", "(x + 3)/2", "2x − 3", "1/(2x + 3)"],
    answer: 0,
  },
  {
    text: "What is the sum to infinity of 1 + ½ + ¼ + …?",
    options: ["1½", "1¾", "2", "It has no finite sum"],
    answer: 2,
  },
  {
    text: "What is the value of ⁵C₂?",
    options: ["5", "10", "20", "25"],
    answer: 1,
  },
  {
    text: "If i² = −1, what is (2 + i)(2 − i)?",
    options: ["3", "4", "5", "4 − i"],
    answer: 2,
  },
  {
    text: "What is the discriminant of x² + 4x + 4 = 0?",
    options: ["−16", "0", "16", "32"],
    answer: 1,
  },
];

// To add a course, write its questions above and add one line here.
export const courses: Course[] = [
  { slug: "phy101", code: "PHY 101", title: "General Physics I", minutes: 15, questions: phy101 },
  { slug: "mth101", code: "MTH 101", title: "Elementary Mathematics I", minutes: 10, questions: mth101 },
];

export const findCourse = (slug: string) => courses.find((c) => c.slug === slug);

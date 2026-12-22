/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  JOVE CATALOGUE — WHAT JOVE OFFERS AND WHAT CUSTOMERS PAY
 * ─────────────────────────────────────────────────────────────────────────────
 *  Since Nov 2026 JOVE supplies kits to schools and trains their teachers
 *  (`offers`, `teacherTraining`, `trainingFilm`, `kits`). The grade bands say
 *  what each kit teaches. The JOVE Day, Quarter, Year and Club values below are
 *  kept only for old HQ records; the public site no longer offers them.
 *  Everything here is a PUBLIC price. The public website, the HQ portal (proposals,
 *  invoices, calculators) and the brochures all read from here.
 *
 *  The prices are set in HQ → Money → Prices & Costs. The build reads them from
 *  the private data repository (next.config.ts → JOVE_PRICEBOOK); the numbers
 *  typed in this file are only the starting values, used until a price book has
 *  been saved. To change a price, change it in HQ, not here.
 *
 *  Nothing in this file is private. What things cost JOVE (parts, margins, the
 *  cost of a JOVE Day, monthly costs, launch budget, targets) lives only in the
 *  price book and reaches HQ at run time, for the roles that see Finance.
 *
 *  Currency: INR. School workshop prices are EXCLUSIVE of GST. Online kit MRPs
 *  are INCLUSIVE of GST.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { KIT_RANGE, type PublicPrices } from "@/lib/pricebook/types";

const live: Partial<PublicPrices> = (() => {
  try {
    return (JSON.parse(process.env.JOVE_PRICEBOOK || "null") as Partial<PublicPrices> | null) ?? {};
  } catch {
    return {};
  }
})();
/** the saved price when there is one, else the starting value */
const pick = (saved: unknown, starting: number) => (typeof saved === "number" && Number.isFinite(saved) && saved >= 0 ? saved : starting);
const inr = (n: number) => `₹${new Intl.NumberFormat("en-IN").format(n)}`;
const range = (values: number[]) => {
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  return lo === hi ? inr(lo) : `${inr(lo)} – ${inr(hi)}`;
};
const listAnd = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}` : items.join(""));

/** Fingerprint of the saved prices this build was made with ("" = the starting values). HQ compares it with the price book. */
export const priceStamp = typeof live.stamp === "string" ? live.stamp : "";

export type GradeBandId = "g1-2" | "g3-5" | "g6-8" | "g9-10";

export interface GradeBand {
  id: GradeBandId;
  grades: string;
  name: string;
  theme: string;
  tagline: string;
  durationMin: number;
  pricePerStudent: number; // JOVE Day, ex-GST
  quarterPricePerStudent: number; // JOVE Quarter (3 sessions), ex-GST
  yearPricePerStudent: number; // JOVE Year (8 sessions), ex-GST
  studentsPerStation: number;
  maxPerSession: number;
  image: string;
  kitId: KitId;
  outcomes: string[];
  activities: { title: string; minutes: number; detail: string }[];
  skills: string[];
}

const BANDS: GradeBand[] = [
  {
    id: "g1-2",
    grades: "Grades 1–2",
    name: "Little Inventors",
    theme: "Meet the Robots",
    tagline: "Wonder first. Wires later.",
    durationMin: 75,
    pricePerStudent: 249,
    quarterPricePerStudent: 649,
    yearPricePerStudent: 1599,
    studentsPerStation: 4,
    maxPerSession: 120,
    image: "/images/age/age-1.webp",
    kitId: "spark",
    outcomes: [
      "Tell the difference between a robot, a machine and a living thing",
      "Make an LED light up and a motor spin using a simple circuit",
      "Give step-by-step instructions (algorithms) through an unplugged coding game",
      "Build and decorate a light-up cardboard robot buddy",
    ],
    activities: [
      { title: "Robot or Not? (story + live robot show)", minutes: 15, detail: "A live robot demo and a picture game: which of these can sense, think and act?" },
      { title: "Human Robot unplugged coding", minutes: 15, detail: "Children program a classmate with arrow cards to reach the treasure." },
      { title: "Light-up Robot Buddy build", minutes: 30, detail: "Snap a battery, switch and LED into a die-cut cardboard robot. Add a spinning fan hat." },
      { title: "Show & Glow parade", minutes: 15, detail: "Every team switches on its robot together — the moment is filmed for the school reel." },
    ],
    skills: ["Curiosity", "Sequencing", "Fine motor skills", "Teamwork", "Basic circuits"],
  },
  {
    id: "g3-5",
    grades: "Grades 3–5",
    name: "Young Makers",
    theme: "Circuits & Smart Machines",
    tagline: "If it moves, they can build it.",
    durationMin: 105,
    pricePerStudent: 349,
    quarterPricePerStudent: 899,
    yearPricePerStudent: 2199,
    studentsPerStation: 5,
    maxPerSession: 125,
    image: "/images/age/age-2.webp",
    kitId: "explorer",
    outcomes: [
      "Explain how electricity flows in a closed circuit and what a switch, sensor and motor do",
      "Build a light-seeking robot car that follows a torch",
      "Find and fix a wiring fault by following the circuit from + to −",
      "Spot AI in daily life — from face unlock to recommendations",
    ],
    activities: [
      { title: "Sense–Think–Act warm-up", minutes: 15, detail: "Every robot has eyes, a brain and muscles. We find them on a real robot." },
      { title: "Circuit challenge", minutes: 20, detail: "Teams complete circuits on a breadboard to light LEDs and run a motor." },
      { title: "Light-seeking robot car build", minutes: 45, detail: "Assemble the chassis, motors and light sensors — then race the cars with torches." },
      { title: "Find the fault", minutes: 15, detail: "The car on our 3D bench, on the big screen: a wire goes missing and teams follow the circuit to find it." },
      { title: "AI around us quiz + certificates", minutes: 10, detail: "A fast quiz, team awards and the group photo for the film." },
    ],
    skills: ["Circuits", "Logical thinking", "Fault finding", "Problem solving", "Collaboration"],
  },
  {
    id: "g6-8",
    grades: "Grades 6–8",
    name: "Robo Engineers",
    theme: "Sense · Think · Act",
    tagline: "Real sensors. Real code. Real robots.",
    durationMin: 150,
    pricePerStudent: 449,
    quarterPricePerStudent: 1149,
    yearPricePerStudent: 2799,
    studentsPerStation: 5,
    maxPerSession: 125,
    image: "/images/age/age-3.webp",
    kitId: "builder",
    outcomes: [
      "Wire and program a microcontroller (Arduino) to read sensors and drive motors",
      "Build an obstacle-avoiding robot car using an ultrasonic sensor",
      "Understand distance = speed × time through the echo principle",
      "Change one value in the code, predict what the car will do and test it on the arena",
    ],
    activities: [
      { title: "Inside a robot: sensors, controllers, actuators", minutes: 20, detail: "Live teardown of a JOVE robot with the parts projected on screen." },
      { title: "Arduino first program", minutes: 25, detail: "Blink, beep and read the ultrasonic sensor — first lines of real code." },
      { title: "Obstacle-avoiding robot build", minutes: 60, detail: "Team build + code + test on the JOVE arena. Fastest clean run wins." },
      { title: "Tune it: one change, one test", minutes: 30, detail: "Teams change one number in their code, predict, and test on the arena, with the same car on our 3D bench on the big screen." },
      { title: "Showcase & certificates", minutes: 15, detail: "Teams demo, explain, and receive certificates — filmed for the reels." },
    ],
    skills: ["Arduino & electronics", "C++ basics", "Sensors", "Testing & tuning", "Engineering design"],
  },
  {
    id: "g9-10",
    grades: "Grades 9–10",
    name: "AI Innovators",
    theme: "Build an AI that Sees",
    tagline: "From data to decisions — and the ethics in between.",
    durationMin: 180,
    pricePerStudent: 549,
    quarterPricePerStudent: 1399,
    yearPricePerStudent: 3399,
    studentsPerStation: 5,
    maxPerSession: 120,
    image: "/images/age/age-4.webp",
    kitId: "innovator",
    outcomes: [
      "Explain how machine learning differs from traditional programming",
      "Collect data, train, test and improve an image-recognition model",
      "Connect an AI model to a robot so it reacts to what it sees",
      "Debate bias, privacy and responsible AI with real examples",
      "Pitch an AI-for-good idea in a 3-minute team presentation",
    ],
    activities: [
      { title: "How machines learn", minutes: 25, detail: "Data, features, models, training and testing — with a live demo in Google Teachable Machine." },
      { title: "Servo commander", minutes: 25, detail: "Wire the pan-tilt head on our 3D bench first: servo signals, power and a common ground, then angles and limits." },
      { title: "AI vision build", minutes: 70, detail: "Train a vision model and connect it to a pan-tilt camera robot that tracks objects." },
      { title: "Responsible AI debate", minutes: 20, detail: "Bias, deepfakes, privacy — teams take sides and argue with evidence." },
      { title: "Mini-hackathon pitch", minutes: 40, detail: "Teams pitch an AI-for-good idea for their school or city. Winners featured in the film." },
    ],
    skills: ["Machine learning", "Computer vision", "Python/no-code AI tools", "Ethics & critical thinking", "Pitching"],
  },
];

export const gradeBands: GradeBand[] = BANDS.map((b) => {
  const saved = live.bands?.[b.id];
  return {
    ...b,
    pricePerStudent: pick(saved?.day, b.pricePerStudent),
    quarterPricePerStudent: pick(saved?.quarter, b.quarterPricePerStudent),
    yearPricePerStudent: pick(saved?.year, b.yearPricePerStudent),
  };
});

/**
 * A JOVE Day = one full day on campus. Two halls run in parallel:
 *  Hall A (founder-led) → senior AI & robotics sessions
 *  Hall B (trainer pair) → junior sessions + an overflow batch
 */
export const joveDaySchedule = [
  { time: "07:30", end: "08:30", hall: "Both", title: "Team arrival & setup", detail: "Stations, arena mats, projector, banners, media rig and drone pre-flight checks.", who: "Full team" },
  { time: "08:30", end: "09:00", hall: "Assembly", title: "Opening robot + drone show", detail: "15-minute live show for the whole school, principal welcome, opening reel shots.", who: "All grades" },
  { time: "09:00", end: "12:00", hall: "Hall A", title: "AI Innovators", detail: "Grades 9–10 · 3 hours · Build an AI that Sees", who: "Grades 9–10" },
  { time: "09:00", end: "10:15", hall: "Hall B", title: "Little Inventors", detail: "Grades 1–2 · 75 minutes · Meet the Robots", who: "Grades 1–2" },
  { time: "10:30", end: "12:15", hall: "Hall B", title: "Young Makers", detail: "Grades 3–5 · 1 h 45 m · Circuits & Smart Machines", who: "Grades 3–5" },
  { time: "12:15", end: "12:45", hall: "Both", title: "Lunch & station reset", detail: "Kits reset, cells swapped, consumables refilled, footage backed up.", who: "Team" },
  { time: "12:45", end: "15:15", hall: "Hall A", title: "Robo Engineers", detail: "Grades 6–8 · 2.5 hours · Sense · Think · Act", who: "Grades 6–8" },
  { time: "12:45", end: "14:30", hall: "Hall B", title: "Overflow batch", detail: "Second batch for the largest grade group (if booked).", who: "As booked" },
  { time: "15:20", end: "15:50", hall: "Assembly", title: "Showcase & certificate ceremony", detail: "Best teams demo on stage, group photos, closing drone shot of the whole school.", who: "All participants" },
  { time: "15:50", end: "16:30", hall: "Office", title: "Principal interview & pack-up", detail: "Testimonial interview, feedback forms, inventory check-out.", who: "Founders + media" },
] as const;

const RULES = {
  minimumStudents: 200,
  minimumBilling: 70_000, // ex-GST
  maxStudentsPerDay: 480,
  advancePercent: 50,
  balanceDueDays: 7,
  gstPercent: 18,
  teamSize: { founders: 2, trainers: 2, media: 1 },
  /** Target average realised price per student across a typical grade mix. */
  targetAvgPricePerStudent: 400,
  targetStudentsPerDay: 250,
};

/** Commercial rules for a JOVE Day. */
export const joveDayRules = {
  ...RULES,
  minimumStudents: pick(live.rules?.minimumStudents, RULES.minimumStudents),
  minimumBilling: pick(live.rules?.minimumBilling, RULES.minimumBilling),
  maxStudentsPerDay: pick(live.rules?.maxStudentsPerDay, RULES.maxStudentsPerDay),
  advancePercent: pick(live.rules?.advancePercent, RULES.advancePercent),
  balanceDueDays: pick(live.rules?.balanceDueDays, RULES.balanceDueDays),
  gstPercent: pick(live.rules?.gstPercent, RULES.gstPercent),
};

/** The differentiator — included free with every JOVE Day (produced by FrameMind AI Studio). */
export const mediaPack = {
  name: "JOVE Media Pack by FrameMind AI Studio",
  marketValue: pick(live.mediaPackValue, 60_000),
  items: [
    { title: "3–4 cinematic reels", detail: "Vertical 9:16, 30–60 s, music-synced, ready for Instagram, YouTube Shorts & WhatsApp status.", delivery: "Within 5 working days" },
    { title: "Full-day highlight film", detail: "3–5 minute 4K film of the entire JOVE Day — opening show to certificate ceremony.", delivery: "Within 10 working days" },
    { title: "Drone aerial shots", detail: "Campus establishing shots + whole-school formation shot (subject to local drone rules & school permission).", delivery: "In the film + raw selects" },
    { title: "30+ edited photos", detail: "Colour-graded stills of students building, testing and celebrating.", delivery: "Within 5 working days" },
    { title: "Principal testimonial clip", detail: "60–90 s interview the school can use for admissions marketing.", delivery: "Within 10 working days" },
    { title: "Captions & posting kit", detail: "Ready-to-post captions, hashtags and a posting schedule for the school's handles.", delivery: "With the reels" },
  ],
  rights: "The school may use all delivered media for its own marketing and admissions. JOVE may use the media for its portfolio (students' faces blurred on request; consent forms collected).",
};

export type PackageId = "jove-day" | "jove-quarter" | "jove-year" | "jove-club";

export interface Package {
  id: PackageId;
  name: string;
  cadence: string;
  headline: string;
  priceNote: string;
  highlight?: boolean;
  includes: string[];
  idealFor: string;
}

/** After-school JOVE Club: price per student per month, and the smallest batch. */
export const clubRules = {
  pricePerMonth: pick(live.club?.pricePerMonth, 799),
  minimumStudents: pick(live.club?.minimumStudents, 25),
};

/** The most a school saves per student on JOVE Quarter against three separate JOVE Days, in percent. */
const quarterSaving = Math.max(0, ...gradeBands.map((b) => (b.pricePerStudent > 0 ? Math.round((1 - b.quarterPricePerStudent / (3 * b.pricePerStudent)) * 100) : 0)));

export const packages: Package[] = [
  {
    id: "jove-day",
    name: "JOVE Day",
    cadence: "One full day",
    headline: "The full-day Robotics & AI festival for your whole school.",
    priceNote: `${range(gradeBands.map((b) => b.pricePerStudent))} per student by grade · min. ${joveDayRules.minimumStudents} students`,
    includes: [
      "Age-specific sessions for Grades 1–10 in one day",
      "Opening robot + drone show for the whole school",
      "All kits, tools and consumables provided",
      "Certificates for every student",
      "FREE Media Pack: 3–4 reels, full-day film, drone shots, photos",
      "Post-workshop report for the school management",
    ],
    idealFor: "Schools trying JOVE for the first time, annual days, science weeks.",
  },
  {
    id: "jove-quarter",
    name: "JOVE Quarter",
    cadence: "3 months · 3 JOVE Days",
    headline: "A progressive 3-level journey, one JOVE Day every month.",
    priceNote: `${range(gradeBands.map((b) => b.quarterPricePerStudent))} per student per quarter${quarterSaving > 0 ? ` (up to ${quarterSaving}% saving)` : ""}`,
    highlight: true,
    includes: [
      "3 JOVE Days — Level 1 → 2 → 3 curriculum that builds month on month",
      "Media Pack every month (9–12 reels + 3 films per quarter)",
      "Teacher orientation session (2 hours)",
      "Student progress report + skill badges",
      "End-of-quarter mini-showcase for parents",
      "Priority booking dates",
    ],
    idealFor: "Schools that want visible, recurring STEM momentum and content for social media.",
  },
  {
    id: "jove-year",
    name: "JOVE Year",
    cadence: "Academic year · 8 sessions",
    headline: "Your school's Robotics & AI department — run by JOVE.",
    priceNote: `${range(gradeBands.map((b) => b.yearPricePerStudent))} per student per year`,
    includes: [
      "8 sessions across the academic year + annual Innovation Showcase",
      "JOVE Robotics Corner set up on campus (kits stay at school)",
      "Training & certification for 2 school teachers",
      "Entry to the inter-school JOVE Robo League",
      "Annual showcase film + monthly reels",
      "30% off Social Media Management add-on",
    ],
    idealFor: "Schools building a long-term STEM identity and admissions advantage.",
  },
  {
    id: "jove-club",
    name: "JOVE Club",
    cadence: "Monthly · after school",
    headline: "Weekly after-school Robotics & AI club on your campus.",
    priceNote: `${inr(clubRules.pricePerMonth)} per student per month · min. ${clubRules.minimumStudents} students`,
    includes: [
      "4 × 60-minute sessions per month",
      "Project-based curriculum (build something every month)",
      "Kits provided during sessions",
      "Monthly parent update + project video",
    ],
    idealFor: "Schools with motivated students who want more than one day a term.",
  },
];

export interface AddOn {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  unit: string;
  detail: string;
  owner: "JOVE" | "FrameMind AI Studio";
}

/** How an add-on's price is worded: a plain price, "from …" for a quote that starts there, or the bulk discount on kits. */
const ADD_ONS: (Omit<AddOn, "price"> & { priceKind?: "from" | "discount" })[] = [
  { id: "smm-starter", name: "Social Media Management — Starter", priceValue: 14999, unit: "month", detail: "8 posts + 4 reels per month, captions, scheduling, monthly report.", owner: "FrameMind AI Studio" },
  { id: "smm-growth", name: "Social Media Management — Growth", priceValue: 24999, unit: "month", detail: "12 posts + 8 reels, stories, community replies, admissions ad campaign management (ad spend extra).", owner: "FrameMind AI Studio" },
  { id: "smm-premium", name: "Social Media Management — Premium", priceValue: 39999, unit: "month", detail: "Everything in Growth + monthly campus shoot day, YouTube management, quarterly brand film.", owner: "FrameMind AI Studio" },
  { id: "film-admissions", name: "Admissions / Commercial Film", priceValue: 45000, unit: "project", detail: "1-day shoot, 2-minute school film + 3 reels, drone shots, colour grade.", owner: "FrameMind AI Studio" },
  { id: "film-premium", name: "Premium Brand Film", priceValue: 95000, unit: "project", detail: "2-day shoot, 5-minute documentary-style film, interviews, 6 reels, drone, licensed music.", owner: "FrameMind AI Studio" },
  { id: "teacher-training", name: "Teacher Training & Certification", priceValue: 1499, unit: "teacher", detail: "4-hour hands-on robotics & AI training with JOVE certificate (min. 10 teachers).", owner: "JOVE" },
  { id: "take-home-kits", name: "Take-home Kits for Students", priceValue: 0, unit: "kit", detail: "Each student takes their own kit home — at a discount on any JOVE kit.", owner: "JOVE", priceKind: "discount" },
  { id: "lab-setup", name: "Robotics & AI Lab Setup (turnkey)", priceValue: 350000, unit: "project", detail: "Design, furniture layout, kits, tools, curriculum and teacher training for a permanent campus lab (ATL-style).", owner: "JOVE", priceKind: "from" },
];

/** Off the MRP, in percent: for take-home kits, and for schools on a kit with no school price of its own. */
export const schoolDiscountPercent = pick(live.schoolDiscountPercent, 10);

export const addOns: AddOn[] = ADD_ONS.map(({ priceKind, ...a }) => {
  const priceValue = priceKind === "discount" ? 0 : pick(live.addOns?.[a.id], a.priceValue);
  const price = priceKind === "discount" ? `${schoolDiscountPercent}% off MRP` : priceKind === "from" ? `from ${inr(priceValue)}` : a.unit === "project" ? inr(priceValue) : `${inr(priceValue)} / ${a.unit}`;
  return { ...a, priceValue, price };
});

/* ───────────────────────────── the offer since Nov 2026: kits + teacher training ───────────────────────────── */

const TRAINING = { hours: 4, minimumTeachers: 10, minimumKits: 30 };

/** How long a teacher training is, the smallest group, and the smallest school kit order (set in HQ → Prices & Costs). */
export const trainingRules = {
  hours: pick(live.training?.hours, TRAINING.hours),
  minimumTeachers: pick(live.training?.minimumTeachers, TRAINING.minimumTeachers),
  minimumKits: pick(live.training?.minimumKits, TRAINING.minimumKits),
};

const trainingPrice = addOns.find((a) => a.id === "teacher-training")?.priceValue ?? 0;

/** Teacher Training & Certification: JOVE trains a school's teachers to teach with the kits. Ex-GST, per teacher. */
export const teacherTraining = {
  name: "Teacher Training & Certification",
  pricePerTeacher: trainingPrice,
  price: `${inr(trainingPrice)} per teacher`,
  hours: trainingRules.hours,
  minimumTeachers: trainingRules.minimumTeachers,
  includes: [
    `${trainingRules.hours} hours, hands-on, on your campus: every teacher builds the projects themselves`,
    "How to run each project in class: setting up, the build, the questions to ask, fixing faults",
    "Lesson plans and teacher guides for every project in the kits you choose",
    "The JOVE 3D practice bench, to rehearse a build before the class and to project it",
    "Safety and classroom management for hands-on sessions",
    "A JOVE certificate for every teacher who completes the training",
  ],
};

/** FrameMind AI Studio films the teacher training day for the school. */
export const trainingFilm = {
  name: "Film of your teacher training by FrameMind AI Studio",
  items: [
    { title: "A short film of the training day", detail: "Your teachers building and testing the projects, ready for the school's website and social media." },
    { title: "Edited photos", detail: "Colour-graded stills of the training, for newsletters and admissions material." },
  ],
  rights: "The school may use the film and photos for its own communication. JOVE may use them for its portfolio, with the consent of the teachers shown.",
};

export type OfferId = "kits-training" | "kits" | "training" | "lab-setup";

export interface Offer {
  id: OfferId;
  /** a short tag above the name */
  tag: string;
  name: string;
  headline: string;
  priceNote: string;
  highlight?: boolean;
  includes: string[];
  idealFor: string;
}

export type KitId = "spark" | "explorer" | "builder" | "innovator";

export interface Kit {
  id: KitId;
  /** public address: /kits/<slug> */
  slug: "jugnu" | "jugaad" | "yantra" | "drishti";
  sku: string;
  name: string;
  grades: string;
  project: string;
  description: string;
  mrp: number; // online, incl. GST
  schoolPrice: number; // bulk (>= 30 kits), incl. GST
  image: string;
  highlights: string[];
  inTheBox: string[];
  weightGrams: number;
  /** AA cells one station uses in a session (null = the kit runs from USB or a power module) */
  aaCells: number | null;
  /** The plain mailer box the kit is sold in: inside size in mm (length × width × height). The box stickers are sized from it. */
  box: { label: string; length: number; width: number; height: number };
}

/**
 * The kit range on sale. The ids (spark, explorer, builder, innovator) are the ones every saved HQ record uses, so they
 * stay; since Dec 2026 they stand for Jugnu, Jugaad, Yantra and Drishti AI. What the public pages say about each kit
 * comes from content/public/<slug>.json. Weights and box sizes are still those of the earlier kits: check before printing.
 */
const KITS: Kit[] = [
  {
    id: "spark",
    slug: "jugnu",
    sku: "JOVE-KIT-JGN",
    name: "JOVE Jugnu Kit",
    grades: "Class 1–2 · Ages 6–8",
    project: "25 light, sound and motion projects",
    description: "A first electronics kit: lights, a buzzer, a motor and magnets that clip together. No coding, no breadboard and no soldering.",
    mrp: 1299,
    schoolPrice: 1169,
    image: "/images/kits/kit-spark.webp",
    highlights: ["No soldering", "No coding, no screen", "25 projects in one box", "Picture build-book"],
    inTheBox: ["2×AA battery box with switch", "AA batteries", "Crocodile-clip leads", "LEDs, 5 mm assorted + 2 colour-changing", "Active buzzer", "130 DC motor", "Propeller, 2 wheels, pulley set", "Push buttons + slide switch", "Tilt switch", "Reed switch + magnet", "Dark-sensor module (LDR)", "Copper tape, 3 m", "CR2032 coin cells", "Aluminium foil + 1 m bare wire", "Die-cut printed card sheets (9)", "Craft pack: sticks, straws, bands, tape", "Picture build-book, 24 pages + 12 challenge cards"],
    weightGrams: 280,
    aaCells: 2,
    box: { label: "7 × 7 × 2 in", length: 178, width: 178, height: 51 },
  },
  {
    id: "explorer",
    slug: "jugaad",
    sku: "JOVE-KIT-JGD",
    name: "JOVE Jugaad Kit",
    grades: "Class 3–5 · Ages 8–11",
    project: "27 plug-in robotics and block coding projects",
    description: "Sensors, motors and a servo that plug into one board, programmed with blocks. No soldering and no breadboard.",
    mrp: 3499,
    schoolPrice: 3149,
    image: "/images/kits/kit-explorer.webp",
    highlights: ["No soldering", "Block coding", "27 projects in one box", "Plug-in sensors and motors"],
    inTheBox: ["Uno-compatible board (CH340, Type-C)", "Sensor shield with built-in motor driver", "USB cable", "IR sensor modules", "LDR (light) modules", "Ultrasonic sensor HC-SR04", "Soil / rain probe module", "Buzzer module", "Traffic-light LED module", "Button modules", "SG90 servo", "BO gear motors", "Wheels + caster", "4×AA holder + batteries", "Laser-cut chassis + mounts", "Card build sheets (gate, bin, street, house)", "3-pin plug-in cables", "Screws, standoffs, screwdriver", "Build guide, 40 pages + 12 challenge cards"],
    weightGrams: 520,
    aaCells: 4,
    box: { label: "7 × 5 × 2.5 in", length: 178, width: 127, height: 64 },
  },
  {
    id: "builder",
    slug: "yantra",
    sku: "JOVE-KIT-YNT",
    name: "JOVE Yantra Kit",
    grades: "Class 6–8 · Ages 11–14",
    project: "27 ESP32 robotics and IoT projects",
    description: "Breadboard wiring, text code and the internet of things on one ESP32 board: a rover, a weather station, alarms and more.",
    mrp: 4799,
    schoolPrice: 4319,
    image: "/images/kits/kit-builder.webp",
    highlights: ["ESP32 with Wi-Fi and Bluetooth", "Real breadboard wiring", "27 projects in one box", "Arduino C code"],
    inTheBox: ["ESP32 dev board (WiFi + Bluetooth)", "ESP32 expansion / terminal board", "USB cable", "Breadboard (400) + jumper set", "Motor driver (TB6612 / L298)", "BO gear motors", "Wheels + caster", "Laser-cut chassis", "0.96\" OLED display (I2C)", "DHT11 temperature and humidity", "PIR motion sensor", "MQ-2 gas / smoke sensor", "Ultrasonic sensor HC-SR04", "IR sensor modules", "LDR + soil probe", "SG90 servo", "Mini water pump + 1 m tube", "Relay module (batteries only)", "Buzzer, RGB LED, buttons, resistors", "6×AA holder with switch + cells", "Screws, standoffs, screwdriver", "Build guide, 56 pages + 12 challenge cards"],
    weightGrams: 900,
    aaCells: 6,
    box: { label: "8 × 6 × 3 in", length: 203, width: 152, height: 76 },
  },
  {
    id: "innovator",
    slug: "drishti",
    sku: "JOVE-KIT-DRS",
    name: "JOVE Drishti AI Kit",
    grades: "Class 9–10 · Ages 14–16",
    project: "Teach a camera and a microphone: 27 AI projects",
    description: "Students collect data, train their own models and connect them to servos and sensors, and question what the AI gets wrong.",
    mrp: 7499,
    schoolPrice: 6749,
    image: "/images/kits/kit-innovator.webp",
    highlights: ["Camera and microphone", "Train your own AI models", "27 projects in one box", "Bias, privacy and consent covered"],
    inTheBox: ["ESP32-S3 dev board", "ESP32-CAM + USB programmer", "USB cables", "Pan-tilt bracket + 2 SG90 servos", "Extra SG90 servo", "INMP441 I2S microphone", "0.96\" OLED display", "Ultrasonic sensor", "PIR motion sensor", "DHT11 temperature and humidity", "130 motor + fan + driver", "Breadboard + jumpers", "Buzzer, RGB LED, buttons", "5 V 2 A adapter", "Acrylic base + camera stand", "AI cards and props (waste, leaves, fruit, helmet)", "Screws and standoffs", "Guide, 64 pages + challenge cards"],
    weightGrams: 1100,
    aaCells: null,
    box: { label: "9 × 8 × 2.5 in", length: 229, width: 203, height: 64 },
  },
];

/** Kit prices saved in HQ count only when they were saved for this range, never the prices of the kits it replaced. */
const savedKits = live.kitRange === KIT_RANGE ? live.kits : undefined;

export const kits: Kit[] = KITS.map((k) => {
  const saved = savedKits?.[k.id];
  return { ...k, mrp: pick(saved?.mrp, k.mrp), schoolPrice: pick(saved?.schoolPrice, k.schoolPrice) };
});

/** The smallest saving a school gets on any kit, in whole percent. */
export const schoolSavingPercent = Math.floor(Math.min(...kits.map((k) => (1 - k.schoolPrice / k.mrp) * 100)) + 1e-9);

const schoolPrices = () => range(kits.map((k) => k.schoolPrice));
const labSetup = addOns.find((a) => a.id === "lab-setup");

/** What a school can buy from JOVE (public site, proposals and brochures). */
export const offers: Offer[] = [
  {
    id: "kits-training",
    tag: "Most schools",
    name: "Kits + Teacher Training",
    headline: "Class sets of kits, and your own teachers trained to teach with them.",
    priceNote: `Kits ${schoolPrices()} each (incl. GST) + training ${teacherTraining.price} (ex-GST)`,
    highlight: true,
    includes: [
      `Class sets of JOVE kits for the grades you choose, at the school price (from ${trainingRules.minimumKits} kits)`,
      `${teacherTraining.hours}-hour hands-on teacher training and certification on your campus`,
      "Lesson plans and teacher guides for every project",
      "The free 3D practice bench for teachers and students",
      "A short film and photos of the training day by FrameMind AI Studio",
    ],
    idealFor: "Schools starting robotics and AI in class with their own teachers.",
  },
  {
    id: "kits",
    tag: "Kits only",
    name: "Kits for schools",
    headline: "JOVE kits in class sets, at the school price.",
    priceNote: `${schoolPrices()} per kit (incl. GST) · from ${trainingRules.minimumKits} kits`,
    includes: ["Jugnu, Jugaad, Yantra and Drishti AI kits for Class 1–10", "A printed build guide in every kit", "Lesson plans for teachers", "The free 3D practice bench"],
    idealFor: "Schools whose teachers already run hands-on science or ATL sessions.",
  },
  {
    id: "training",
    tag: "Training only",
    name: "Teacher Training & Certification",
    headline: "Your teachers, confident with robotics and AI in one session.",
    priceNote: `${teacherTraining.price} (ex-GST) · ${teacherTraining.hours} hours · from ${teacherTraining.minimumTeachers} teachers`,
    includes: teacherTraining.includes,
    idealFor: "Schools that have kits or an Atal Tinkering Lab and want their teachers to use it fully.",
  },
  {
    id: "lab-setup",
    tag: "Turnkey",
    name: "Robotics & AI Lab Setup",
    headline: "A permanent robotics and AI lab on your campus.",
    priceNote: labSetup ? `${labSetup.price} (ex-GST)` : "On quote",
    includes: ["Lab layout and furniture plan", "Kits, tools and storage", "Teacher training and certification", "Lesson plans for the year"],
    idealFor: "Schools building an ATL-style lab.",
  },
];

/** What the founders say in public about the first year. Everything else they plan with stays in HQ. */
export const targets = {
  workshopsPerMonth: pick(live.targets?.workshopsPerMonth, 4),
  yearOneSchools: pick(live.targets?.yearOneSchools, 40),
};

/** The robots and props that travel to every JOVE Day for the opening show and the stations. */
export const showpieces = "6-axis arm, robot dog, AI camera, arena mats";

export const faqs = [
  { q: "What does JOVE do for a school?", a: `We supply Robotics & AI kits in class sets and train your teachers to teach with them. Teachers get ${teacherTraining.hours} hours of hands-on training on your campus, lesson plans for every project and a JOVE certificate, so robotics runs in your classes all year.` },
  { q: "How is pricing calculated?", a: `Kits for a school are quoted for the classes and quantity you need, GST included, from ${trainingRules.minimumKits} kits. Teacher training is ${teacherTraining.price} plus GST, from ${teacherTraining.minimumTeachers} teachers. Ask us for a quote for the grades you want.` },
  { q: "Which kit is right for which grade?", a: listAnd(kits.map((k) => `${k.name.replace(/^JOVE\s+/, "")} for ${k.grades.split("·")[0].trim()}`)) + "." },
  { q: "What do teachers get from the training?", a: "They build every project themselves, learn how to run it in class and how to fix the usual faults, and receive lesson plans, teacher guides and a certificate. They can rehearse each build on the free 3D practice bench before the class." },
  { q: "Is the training filmed?", a: "Yes. Our in-house studio, FrameMind AI Studio, films the training day and gives the school a short film and edited photos for its website and social media." },
  { q: "What do you need from the school?", a: "A room with tables and power points, a projector or screen, and the teachers for the session. We bring the kits, tools and everything for the training." },
  { q: "Can we try it first?", a: "Yes. The free Virtual Lab is a 3D bench: anyone can wire a circuit, switch on and see it work. We can also show a kit at your school." },
  { q: "Which boards and syllabi do you align to?", a: "Each guided project names the topic it maps to: NCF Foundational Stage for Class 1–2, NCERT Our Wondrous World for Class 3–5, NCERT Curiosity for Class 6–8, and CBSE AI (417) with Science for Class 9–10. Teachers should confirm against their current syllabus." },
];

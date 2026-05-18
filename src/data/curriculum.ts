// Learning-path sequencing, kept separate from topic content (topics/).
// References topic slugs; GC2 entries (and any not-yet-written module) render
// as "Coming soon" until their file lands in topics/. See DESIGN.md.

export type Course = "gc1" | "gc2";

export interface CurriculumEntry {
  slug: string;
  title: string; // fallback title for not-yet-written modules
  prerequisites: string[]; // topic slugs
}

export interface CurriculumUnit {
  id: string;
  course: Course;
  title: string;
  summary: string;
  entries: CurriculumEntry[];
}

export const courseMeta: Record<
  Course,
  { label: string; short: string; blurb: string }
> = {
  gc1: {
    label: "General Chemistry 1",
    short: "GC1",
    blurb:
      "From what matter is to how reactions are counted — the foundation, taught intuition-first.",
  },
  gc2: {
    label: "General Chemistry 2",
    short: "GC2",
    blurb:
      "How reactions behave: rates, equilibrium, acidity, energy, and electron transfer.",
  },
};

export const curriculum: CurriculumUnit[] = [
  // ---------------- GC1 ----------------
  {
    id: "foundations",
    course: "gc1",
    title: "Unit 1 · Foundations of Matter",
    summary:
      "What matter is, how we measure it, and the particles every atom is built from.",
    entries: [
      { slug: "matter-measurement", title: "Matter, Measurement & Change", prerequisites: [] },
      { slug: "atoms-isotopes", title: "Atoms, Isotopes & the Periodic Table", prerequisites: ["matter-measurement"] },
    ],
  },
  {
    id: "electrons-periodicity",
    course: "gc1",
    title: "Unit 2 · Electrons & Periodicity",
    summary:
      "Where electrons live in an atom, and why that produces the repeating patterns of the periodic table.",
    entries: [
      { slug: "electronic-structure", title: "Electronic Structure of Atoms", prerequisites: ["atoms-isotopes"] },
      { slug: "periodic-trends", title: "Periodic Trends", prerequisites: ["electronic-structure"] },
    ],
  },
  {
    id: "compounds-bonding",
    course: "gc1",
    title: "Unit 3 · Compounds & Bonding",
    summary:
      "How atoms join into compounds, the shapes those compounds take, and how we name them.",
    entries: [
      { slug: "chemical-bonding", title: "Chemical Bonding", prerequisites: ["periodic-trends"] },
      { slug: "molecular-shapes", title: "Molecular Shapes", prerequisites: ["chemical-bonding"] },
      { slug: "nomenclature", title: "Naming Compounds & Formulas", prerequisites: ["chemical-bonding"] },
    ],
  },
  {
    id: "reactions-stoichiometry",
    course: "gc1",
    title: "Unit 4 · Reactions & Stoichiometry",
    summary:
      "Counting atoms by weighing them: the mole, balanced equations, and reactions in solution.",
    entries: [
      { slug: "stoichiometry", title: "The Mole & Stoichiometry", prerequisites: ["nomenclature"] },
      { slug: "reactions-in-solution", title: "Reactions in Solution", prerequisites: ["stoichiometry"] },
    ],
  },
  {
    id: "gases-energy",
    course: "gc1",
    title: "Unit 5 · Gases & Energy",
    summary:
      "The behavior of gases and the heat that flows when chemical bonds rearrange.",
    entries: [
      { slug: "gases", title: "Gases", prerequisites: ["stoichiometry"] },
      { slug: "thermochemistry", title: "Thermochemistry", prerequisites: ["stoichiometry"] },
    ],
  },

  // ---------------- GC2 (structure locked; content authored later) ----------
  {
    id: "states-solutions",
    course: "gc2",
    title: "Unit 6 · States of Matter & Solutions",
    summary:
      "Why substances are solid, liquid, or gas, and how dissolving changes a solvent's properties.",
    entries: [
      { slug: "intermolecular-forces", title: "Intermolecular Forces, Liquids & Solids", prerequisites: ["chemical-bonding"] },
      { slug: "solutions-colligative", title: "Solutions & Colligative Properties", prerequisites: ["reactions-in-solution"] },
    ],
  },
  {
    id: "kinetics-equilibrium",
    course: "gc2",
    title: "Unit 7 · Kinetics & Equilibrium",
    summary:
      "How fast reactions go, and where they settle when forward and reverse rates balance.",
    entries: [
      { slug: "kinetics", title: "Chemical Kinetics", prerequisites: ["stoichiometry"] },
      { slug: "equilibrium", title: "Chemical Equilibrium", prerequisites: ["kinetics"] },
    ],
  },
  {
    id: "aqueous-equilibria",
    course: "gc2",
    title: "Unit 8 · Acids, Bases & Aqueous Equilibria",
    summary:
      "Acidity as an equilibrium, and the buffers, titrations, and solubility that follow from it.",
    entries: [
      { slug: "acids-bases", title: "Acids & Bases", prerequisites: ["equilibrium"] },
      { slug: "aqueous-equilibria", title: "Buffers, Titrations & Solubility Equilibria", prerequisites: ["acids-bases"] },
    ],
  },
  {
    id: "thermo-electro",
    course: "gc2",
    title: "Unit 9 · Thermodynamics & Electrochemistry",
    summary:
      "What makes a reaction spontaneous, and how electron transfer is harnessed as electricity.",
    entries: [
      { slug: "thermodynamics", title: "Chemical Thermodynamics", prerequisites: ["thermochemistry", "equilibrium"] },
      { slug: "electrochemistry", title: "Electrochemistry", prerequisites: ["thermodynamics"] },
    ],
  },
  {
    id: "special-topics",
    course: "gc2",
    title: "Unit 10 · Special Topics",
    summary: "Two deep branches: the chemistry of the nucleus and the chemistry of carbon.",
    entries: [
      { slug: "nuclear-chemistry", title: "Nuclear Chemistry", prerequisites: ["atoms-isotopes"] },
      { slug: "organic-chemistry", title: "Organic Chemistry Foundations", prerequisites: ["molecular-shapes"] },
    ],
  },
];

export const unitsForCourse = (course: Course): CurriculumUnit[] =>
  curriculum.filter((u) => u.course === course);

// Flat, ordered list of slugs as they appear in the path.
export const orderedSlugs: string[] = curriculum.flatMap((u) =>
  u.entries.map((e) => e.slug)
);

export function curriculumEntry(slug: string): CurriculumEntry | undefined {
  for (const u of curriculum) {
    const e = u.entries.find((x) => x.slug === slug);
    if (e) return e;
  }
  return undefined;
}

export function unitForSlug(slug: string): CurriculumUnit | undefined {
  return curriculum.find((u) => u.entries.some((e) => e.slug === slug));
}

export function adjacentSlugs(slug: string): {
  prev: string | null;
  next: string | null;
} {
  const i = orderedSlugs.indexOf(slug);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? orderedSlugs[i - 1] : null,
    next: i < orderedSlugs.length - 1 ? orderedSlugs[i + 1] : null,
  };
}

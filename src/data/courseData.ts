import type { CourseUnit } from "../types/course";
import { unit0Lessons } from "./unit0";

const unitTitles = [
  "Foundations: Measurement, Units, and Chemical Problem Solving",
  "Matter and Atomic Theory",
  "The Periodic Table",
  "Chemical Bonding",
  "Nomenclature and Chemical Formulas",
  "The Mole and Chemical Quantities",
  "Chemical Reactions and Equations",
  "Stoichiometry",
  "Aqueous Solutions and Solubility",
  "Acids and Bases",
  "Gases",
  "Thermochemistry",
  "Atomic Structure and Quantum Theory",
  "Molecular Geometry and Intermolecular Forces",
  "Chemical Equilibrium",
  "Advanced Acid-Base and Solubility Equilibrium",
  "Oxidation-Reduction and Electrochemistry",
  "Chemical Kinetics",
  "Solids, Liquids, and Phase Changes",
  "Introductory Organic Chemistry",
  "Nuclear Chemistry",
];

export const courseUnits: CourseUnit[] = unitTitles.map((title, index) => ({
  id: `unit-${index}`,
  unitNumber: index,
  title,
  description:
    index === 0
      ? "The quantitative language of chemistry: measurement, units, conversions, density, and experimental error."
      : "A future Chemistry Atlas unit reserved in the full General Chemistry roadmap.",
  status: index === 0 ? "available" : "coming-soon",
  difficulty: index < 8 ? "introductory" : index < 16 ? "intermediate" : "advanced",
  estimatedHours: index === 0 ? 8 : index < 8 ? 10 : 12,
  lessons: index === 0 ? unit0Lessons : [],
}));

export const availableLessons = courseUnits.flatMap((unit) => unit.lessons);

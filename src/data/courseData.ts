import type { CourseUnit } from "../types/course";
import { unit0Lessons } from "./unit0";
import { unit1Lessons } from "./unit1";

export const courseUnits: CourseUnit[] = [
  {
    id: "unit-0",
    unitNumber: 0,
    title: "Foundations: Measurement, Units, and Chemical Problem Solving",
    description:
      "The quantitative language of chemistry: measurement, SI and metric units, scientific notation, dimensional analysis, density, temperature conversions, and measurement quality.",
    status: "available",
    difficulty: "introductory",
    estimatedHours: 8,
    lessons: unit0Lessons,
  },
  {
    id: "unit-1",
    unitNumber: 1,
    title: "Matter and Atomic Theory",
    description:
      "Classification of matter, pure substances and mixtures, physical and chemical properties, early atomic theory, isotopes, ions, and the structure of atoms.",
    status: "available",
    difficulty: "introductory",
    estimatedHours: 10,
    lessons: unit1Lessons,
  },
  {
    id: "unit-2",
    unitNumber: 2,
    title: "The Periodic Table",
    description:
      "Periodic organization, element families, metals and nonmetals, atomic size, ionization energy, electron affinity, electronegativity, and periodic trends.",
    status: "coming-soon",
    difficulty: "introductory",
    estimatedHours: 9,
    lessons: [],
  },
  {
    id: "unit-3",
    unitNumber: 3,
    title: "Chemical Bonding",
    description:
      "Ionic, covalent, and metallic bonding; Lewis structures; bond polarity; formal charge; resonance; and the relationship between bonding and properties.",
    status: "coming-soon",
    difficulty: "introductory",
    estimatedHours: 11,
    lessons: [],
  },
  {
    id: "unit-4",
    unitNumber: 4,
    title: "Nomenclature and Chemical Formulas",
    description:
      "Names and formulas for ionic compounds, molecular compounds, acids, hydrates, common polyatomic ions, and formula mass calculations.",
    status: "coming-soon",
    difficulty: "introductory",
    estimatedHours: 10,
    lessons: [],
  },
  {
    id: "unit-5",
    unitNumber: 5,
    title: "The Mole and Chemical Quantities",
    description:
      "Avogadro's number, molar mass, percent composition, empirical formulas, molecular formulas, and conversions among particles, moles, and mass.",
    status: "coming-soon",
    difficulty: "introductory",
    estimatedHours: 11,
    lessons: [],
  },
  {
    id: "unit-6",
    unitNumber: 6,
    title: "Chemical Reactions and Equations",
    description:
      "Evidence of chemical reactions, balanced equations, reaction types, net ionic equations, precipitation, gas-forming reactions, and reaction prediction.",
    status: "coming-soon",
    difficulty: "introductory",
    estimatedHours: 10,
    lessons: [],
  },
  {
    id: "unit-7",
    unitNumber: 7,
    title: "Stoichiometry",
    description:
      "Mole ratios, mass-to-mass calculations, limiting reactants, excess reactants, theoretical yield, actual yield, and percent yield.",
    status: "coming-soon",
    difficulty: "introductory",
    estimatedHours: 12,
    lessons: [],
  },
  {
    id: "unit-8",
    unitNumber: 8,
    title: "Aqueous Solutions and Solubility",
    description:
      "Solution concentration, molarity, dilution, electrolyte behavior, solubility rules, precipitation reactions, and solution stoichiometry.",
    status: "coming-soon",
    difficulty: "intermediate",
    estimatedHours: 11,
    lessons: [],
  },
  {
    id: "unit-9",
    unitNumber: 9,
    title: "Acids and Bases",
    description:
      "Arrhenius and Bronsted-Lowry acids and bases, pH, pOH, strong and weak acids, neutralization, titration, and acid-base stoichiometry.",
    status: "coming-soon",
    difficulty: "intermediate",
    estimatedHours: 12,
    lessons: [],
  },
  {
    id: "unit-10",
    unitNumber: 10,
    title: "Gases",
    description:
      "Gas pressure, Boyle's law, Charles's law, Avogadro's law, the ideal gas law, gas density, Dalton's law, kinetic molecular theory, and gas stoichiometry.",
    status: "coming-soon",
    difficulty: "intermediate",
    estimatedHours: 12,
    lessons: [],
  },
  {
    id: "unit-11",
    unitNumber: 11,
    title: "Thermochemistry",
    description:
      "Heat, work, internal energy, enthalpy, calorimetry, specific heat, Hess's law, reaction enthalpy, and energy changes in chemical processes.",
    status: "coming-soon",
    difficulty: "intermediate",
    estimatedHours: 12,
    lessons: [],
  },
  {
    id: "unit-12",
    unitNumber: 12,
    title: "Atomic Structure and Quantum Theory",
    description:
      "Electromagnetic radiation, quantized energy, atomic spectra, orbitals, quantum numbers, electron configurations, and orbital diagrams.",
    status: "coming-soon",
    difficulty: "intermediate",
    estimatedHours: 13,
    lessons: [],
  },
  {
    id: "unit-13",
    unitNumber: 13,
    title: "Molecular Geometry and Intermolecular Forces",
    description:
      "VSEPR theory, molecular shape, polarity, intermolecular forces, phase behavior, vapor pressure, boiling point, and structure-property relationships.",
    status: "coming-soon",
    difficulty: "intermediate",
    estimatedHours: 12,
    lessons: [],
  },
  {
    id: "unit-14",
    unitNumber: 14,
    title: "Chemical Equilibrium",
    description:
      "Dynamic equilibrium, equilibrium constants, reaction quotients, ICE tables, Le Chatelier's principle, and equilibrium calculations.",
    status: "coming-soon",
    difficulty: "intermediate",
    estimatedHours: 13,
    lessons: [],
  },
  {
    id: "unit-15",
    unitNumber: 15,
    title: "Advanced Acid-Base and Solubility Equilibrium",
    description:
      "Weak acid and base equilibria, buffers, titration curves, Ksp, common ion effects, selective precipitation, and coupled equilibria.",
    status: "coming-soon",
    difficulty: "intermediate",
    estimatedHours: 14,
    lessons: [],
  },
  {
    id: "unit-16",
    unitNumber: 16,
    title: "Oxidation-Reduction and Electrochemistry",
    description:
      "Oxidation states, balancing redox reactions, galvanic cells, electrolytic cells, standard reduction potentials, cell voltage, and electrolysis.",
    status: "coming-soon",
    difficulty: "advanced",
    estimatedHours: 13,
    lessons: [],
  },
  {
    id: "unit-17",
    unitNumber: 17,
    title: "Chemical Kinetics",
    description:
      "Reaction rates, rate laws, reaction order, integrated rate laws, half-life, collision theory, activation energy, mechanisms, and catalysis.",
    status: "coming-soon",
    difficulty: "advanced",
    estimatedHours: 13,
    lessons: [],
  },
  {
    id: "unit-18",
    unitNumber: 18,
    title: "Solids, Liquids, and Phase Changes",
    description:
      "Crystalline solids, unit cells, liquids, phase diagrams, heating curves, vaporization, fusion, sublimation, and phase transition energetics.",
    status: "coming-soon",
    difficulty: "advanced",
    estimatedHours: 11,
    lessons: [],
  },
  {
    id: "unit-19",
    unitNumber: 19,
    title: "Introductory Organic Chemistry",
    description:
      "Carbon bonding, functional groups, hydrocarbons, isomerism, basic organic nomenclature, common reaction patterns, and biochemical connections.",
    status: "coming-soon",
    difficulty: "advanced",
    estimatedHours: 12,
    lessons: [],
  },
  {
    id: "unit-20",
    unitNumber: 20,
    title: "Nuclear Chemistry",
    description:
      "Nuclear particles, isotopic notation, radioactive decay, half-life, nuclear equations, fission, fusion, radiation safety, and nuclear applications.",
    status: "coming-soon",
    difficulty: "advanced",
    estimatedHours: 10,
    lessons: [],
  },
];

export const availableLessons = courseUnits.flatMap((unit) =>
  unit.status === "available" ? unit.lessons.filter((lesson) => lesson.status === "available") : [],
);

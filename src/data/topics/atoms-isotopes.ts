import type { Topic } from "./types";

export const topic: Topic = {
  slug: "atoms-isotopes",
  course: "gc1",
  title: "Atoms, Isotopes & the Periodic Table",
  tagline: "Three particles, arranged in a few simple ways, account for every element there is.",
  icon: "atom",
  accent: "cyan",
  difficulty: "Beginner",
  estMinutes: 30,
  bigIdea:
    "The number of protons in the nucleus is an atom's identity card — it alone decides which element you have, and the periodic table is just those elements arranged so their behavior repeats.",
  overview:
    "Everything you can touch is built from atoms, and atoms are built from just three particles. This module covers what those particles are, how the proton count defines an element, why isotopes give 'messy' atomic masses, and how to read the periodic table as a map rather than a list to memorize.",
  sections: [
    {
      heading: "The Three Subatomic Particles",
      intuition:
        "Picture a sports stadium with a marble at the very center. The marble is the nucleus — protons and neutrons packed together, holding nearly all the mass. The electrons are a few specks buzzing somewhere up in the stands. An atom is overwhelmingly empty space, with almost all its weight crammed into a tiny, dense core.",
      formal:
        "Every atom contains protons (positive charge, in the nucleus), neutrons (no charge, in the nucleus), and electrons (negative charge, surrounding the nucleus). A proton and a neutron each have a mass of about 1 atomic mass unit; an electron is roughly 1,836 times lighter, so essentially all of an atom's mass is in the nucleus. In a neutral atom the number of electrons equals the number of protons, so the charges cancel exactly.",
      checkpoint: {
        question: "Almost all of an atom's mass comes from its:",
        options: [
          "Electrons",
          "Protons and neutrons",
          "Empty space",
          "Electron cloud",
        ],
        correctIndex: 1,
        explanation:
          "Protons and neutrons sit in the nucleus and each weigh ~1 amu; electrons are ~1,836× lighter. The mass is in the nucleus.",
      },
    },
    {
      heading: "Atomic Number: An Element's Identity",
      intuition:
        "If you change the number of protons, you change what the substance fundamentally is — there is no 'carbon with 7 protons,' because 7 protons is nitrogen, full stop. The proton count is not a property of an element; it is the element. Everything else about an atom can vary while it stays the same element. The proton count cannot.",
      formal:
        "The atomic number (Z) is the number of protons in the nucleus and uniquely defines the element. An atom with Z = 6 is always carbon; Z = 79 is always gold. Gaining or losing electrons does not change the element — it makes an ion: losing electrons gives a positive cation, gaining electrons gives a negative anion.",
      keyEquation: "atomic number Z = number of protons",
      workedExample: {
        prompt:
          "An ion has 12 protons and 10 electrons. What element is it, and what is its charge?",
        solution:
          "12 protons → Z = 12 → the element is magnesium (Mg). Identity comes from protons only.\n\nCharge = protons − electrons = 12 − 10 = +2.\n\nThe ion is Mg²⁺.",
      },
      checkpoint: {
        question: "What makes an atom a particular element?",
        options: [
          "Its number of neutrons",
          "Its number of electrons",
          "Its number of protons",
          "Its total mass",
        ],
        correctIndex: 2,
        explanation:
          "The atomic number — the proton count — defines the element. Neutrons and electrons can vary without changing what element it is.",
      },
    },
    {
      heading: "Isotopes and Atomic Mass",
      intuition:
        "Think of isotopes as the same person at different weights — same identity, different mass. All carbon atoms have 6 protons, but some carry 6 neutrons and some carry 8. They behave the same chemically (chemistry is run by electrons), but they weigh different amounts, and some are radioactive. The 'decimal' atomic mass on the periodic table isn't one atom's mass — it's the class average, weighted by how common each isotope is.",
      formal:
        "Isotopes are atoms of the same element (same Z) with different neutron counts, and therefore different mass numbers (A = protons + neutrons). The atomic mass listed on the periodic table is the abundance-weighted average of an element's naturally occurring isotopes, which is why it is rarely a whole number.",
      keyEquation:
        "mass number A = protons + neutrons      atomic mass = Σ(fraction × isotope mass)",
      workedExample: {
        prompt:
          "Chlorine is 75.77% Cl-35 and 24.23% Cl-37. Estimate its average atomic mass.",
        solution:
          "Weight each isotope by its abundance:\n\n(0.7577 × 35) + (0.2423 × 37)\n\n= 26.52 + 8.97 ≈ 35.45 u.\n\nThis is why the periodic table lists ~35.45, not a whole number.",
      },
      checkpoint: {
        question: "Two isotopes of an element always have the same number of:",
        options: ["Neutrons", "Protons", "Nucleons", "Mass"],
        correctIndex: 1,
        explanation:
          "Same element = same proton count (Z). Isotopes differ only in neutrons, so mass number and mass differ.",
      },
    },
    {
      heading: "Reading the Periodic Table",
      intuition:
        "The periodic table looks like a wall of trivia, but it's really a seating chart. Elements in the same column are seated together because they behave alike — all the far-left metals are violently reactive, all the far-right noble gases are aloof and inert. Once you know the neighborhoods, you can predict an element's personality from its address without memorizing each one.",
      formal:
        "The periodic table arranges elements by increasing atomic number into periods (horizontal rows) and groups (vertical columns). Elements in the same group share similar chemical behavior because they have the same number of valence electrons. Key families: alkali metals (group 1, very reactive), alkaline earth metals (group 2), halogens (group 17, very reactive nonmetals), and noble gases (group 18, nearly inert). A staircase line separates metals (left) from nonmetals (right), with metalloids along the border.",
      goDeeper: {
        heading: "Why exactly these blocks? A preview of electron structure",
        body:
          "The table's shape isn't arbitrary — it's a direct picture of how electrons fill orbitals. The 2-column block on the left is the s-block, the 6-column block on the right is the p-block, the 10-column center is the d-block (transition metals), and the detached 14-column strip is the f-block. The period number tells you the outermost electron shell being filled. You'll build this idea properly in the next module, Electronic Structure of Atoms — for now, just know the layout is a consequence, not a coincidence.",
      },
      checkpoint: {
        question: "Elements in the same group of the periodic table have similar chemical properties because they have the same number of:",
        options: [
          "Neutrons",
          "Total electrons",
          "Valence electrons",
          "Protons",
        ],
        correctIndex: 2,
        explanation:
          "Chemical behavior is governed by valence (outer-shell) electrons. Same group → same valence count → similar chemistry.",
      },
    },
  ],
  keyTerms: [
    { term: "Proton", definition: "A positively charged particle in the nucleus; its count defines the element." },
    { term: "Neutron", definition: "An uncharged nuclear particle; varying it produces isotopes." },
    { term: "Electron", definition: "A negatively charged particle surrounding the nucleus; governs chemistry." },
    { term: "Atomic number (Z)", definition: "The number of protons in an atom; uniquely identifies the element." },
    { term: "Mass number (A)", definition: "The total number of protons plus neutrons in an atom." },
    { term: "Isotope", definition: "Atoms of the same element with different numbers of neutrons." },
    { term: "Ion", definition: "An atom with a net charge from losing (cation) or gaining (anion) electrons." },
    { term: "Group", definition: "A vertical column of the periodic table; its elements share similar chemistry." },
  ],
  quiz: [
    {
      question: "An atom with 17 protons, 18 neutrons, and 17 electrons is:",
      options: [
        "A chlorine atom",
        "A chloride ion",
        "An argon atom",
        "A sulfur atom",
      ],
      correctIndex: 0,
      explanation:
        "17 protons → chlorine. Equal protons and electrons (17 = 17) means it is neutral, so it is a chlorine atom, not an ion.",
    },
    {
      question: "Carbon-12 and carbon-14 differ in their number of:",
      options: ["Protons", "Electrons", "Neutrons", "Atomic number"],
      correctIndex: 2,
      explanation:
        "Both are carbon (6 protons). Carbon-12 has 6 neutrons, carbon-14 has 8 — only the neutron count differs.",
    },
    {
      question: "The atomic mass on the periodic table is:",
      options: [
        "The mass of the most common isotope",
        "The mass of one proton",
        "A weighted average of all natural isotopes",
        "Always a whole number",
      ],
      correctIndex: 2,
      explanation:
        "It is the abundance-weighted average across an element's natural isotopes, which is why values like 35.45 (chlorine) aren't whole numbers.",
    },
    {
      question: "A neutral atom has 20 electrons. Its atomic number is:",
      options: ["10", "18", "20", "40"],
      correctIndex: 2,
      explanation:
        "A neutral atom has equal protons and electrons, so 20 electrons means 20 protons → Z = 20 (calcium).",
    },
    {
      question: "Which group contains the noble gases?",
      options: ["Group 1", "Group 2", "Group 17", "Group 18"],
      correctIndex: 3,
      explanation:
        "Group 18 — the noble gases — have full valence shells and are famously unreactive.",
    },
    {
      question: "Forming a cation requires an atom to:",
      options: [
        "Gain electrons",
        "Lose electrons",
        "Gain protons",
        "Lose neutrons",
      ],
      correctIndex: 1,
      explanation:
        "Losing negatively charged electrons leaves a net positive charge — a cation. Proton/neutron counts are not changed by ordinary chemistry.",
    },
    {
      question: "The halogens (very reactive nonmetals) are found in:",
      options: ["Group 1", "Group 2", "Group 17", "Group 18"],
      correctIndex: 2,
      explanation:
        "Group 17 elements (F, Cl, Br, I) are one electron short of a full shell, making them highly reactive nonmetals.",
    },
    {
      question:
        "An ion is written X³⁺ with 10 electrons. How many protons does X have?",
      options: ["7", "10", "13", "23"],
      correctIndex: 2,
      explanation:
        "A 3+ charge means 3 more protons than electrons: protons = electrons + 3 = 10 + 3 = 13 (aluminum).",
    },
  ],
};

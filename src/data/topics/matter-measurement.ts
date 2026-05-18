import type { Topic } from "./types";

export const topic: Topic = {
  slug: "matter-measurement",
  course: "gc1",
  title: "Matter, Measurement & Change",
  tagline: "Before you can explain matter, you have to learn how chemists describe and measure it.",
  icon: "flask",
  accent: "cyan",
  difficulty: "Beginner",
  estMinutes: 25,
  bigIdea:
    "Chemistry is the study of matter and the changes it undergoes — and every claim a chemist makes is only as trustworthy as the measurement behind it.",
  overview:
    "This first module sets up the language of the whole course. You'll learn how matter is classified, the difference between a physical and a chemical change, and — crucially — how chemists handle measurement: units, significant figures, and the dimensional-analysis trick that turns almost every calculation in chemistry into bookkeeping.",
  sections: [
    {
      heading: "What Matter Is, and How We Sort It",
      intuition:
        "Imagine emptying a kitchen drawer onto a table. Some things are pure — a single substance, like a block of salt or a bottle of distilled water. Other things are mixtures — a tossed salad, where you can still see and separate the pieces, or coffee, where the parts are blended so evenly you can't see them anymore. All of chemistry starts by sorting the world this way: is this one substance, or several mixed together?",
      formal:
        "Matter is anything that has mass and takes up space. It is classified as either a pure substance (fixed composition — an element or a compound) or a mixture (two or more substances physically combined). Mixtures are homogeneous (uniform throughout, like saltwater — also called a solution) or heterogeneous (visibly non-uniform, like sand in water). Elements cannot be broken down chemically; compounds are elements chemically bonded in fixed ratios.",
      workedExample: {
        prompt:
          "Classify each: (a) helium gas, (b) table salt (NaCl), (c) Italian dressing, (d) filtered air.",
        solution:
          "(a) Helium is a single element → pure substance.\n\n(b) NaCl is two elements chemically bonded in a fixed 1:1 ratio → pure substance (compound).\n\n(c) Italian dressing separates into layers you can see → heterogeneous mixture.\n\n(d) Filtered air is several gases blended uniformly → homogeneous mixture.",
      },
      checkpoint: {
        question: "Saltwater is best classified as a:",
        options: [
          "Compound",
          "Heterogeneous mixture",
          "Homogeneous mixture",
          "Pure element",
        ],
        correctIndex: 2,
        explanation:
          "The salt is dissolved uniformly throughout the water, so the composition is the same everywhere — that's a homogeneous mixture (a solution). It isn't a compound because the salt and water aren't chemically bonded and the ratio isn't fixed.",
      },
    },
    {
      heading: "Physical vs. Chemical Change",
      intuition:
        "Ice melting and wood burning feel like different categories of event — and they are. Melt ice and you still have water; you could freeze it right back. Burn wood and you can't un-burn it: the smoke and ash are genuinely new substances. The test is simple: after the change, do you still have the same stuff (physical) or different stuff (chemical)?",
      formal:
        "A physical change alters the form or state of matter but not its chemical identity (melting, boiling, dissolving, grinding). A chemical change (a chemical reaction) converts substances into new substances with different properties; common signals are a color change, gas bubbles, a precipitate, or heat/light released or absorbed. Properties are likewise split: physical properties (density, boiling point, color) can be measured without changing identity; chemical properties (flammability, reactivity) describe how a substance transforms.",
      checkpoint: {
        question: "Which of these is a chemical change?",
        options: [
          "Crushing a can",
          "Iron rusting",
          "Dry ice subliming to gas",
          "Dissolving sugar in tea",
        ],
        correctIndex: 1,
        explanation:
          "Rust (iron oxide) is a new substance with different properties from iron — a chemical change. The others only change form or state; the substance is still the same.",
      },
    },
    {
      heading: "Measurement, Units & the SI System",
      intuition:
        "Saying a reaction needs '2 of sugar' is useless — 2 what? Grams? Spoons? Truckloads? A number in chemistry is meaningless without a unit attached. Scientists worldwide agreed on one consistent set of units (the SI system) for exactly this reason: so a measurement made in one lab means the same thing in every other.",
      formal:
        "Every measurement is a number paired with a unit. The SI base units used constantly in chemistry are the kilogram (kg, mass), meter (m, length), second (s, time), kelvin (K, temperature), and mole (mol, amount of substance). Prefixes scale them by powers of ten — kilo (10³), centi (10⁻²), milli (10⁻³), micro (10⁻⁶), nano (10⁻⁹). Temperature conversions matter: K = °C + 273.15.",
      keyEquation: "K = °C + 273.15      1 mL = 1 cm³",
      goDeeper: {
        heading: "Accuracy vs. precision, and why the distinction bites",
        body:
          "Accuracy is how close a measurement is to the true value; precision is how reproducible repeated measurements are. They're independent: a miscalibrated balance can give you 50.000 g every time (highly precise) while the true mass is 48 g (poor accuracy). Random error scatters results around the true value and is reduced by averaging many trials; systematic error shifts every result the same direction and averaging will not fix it — only recalibration will. In real lab work, a tight cluster of wrong answers is the dangerous case, because precision can masquerade as correctness.",
      },
    },
    {
      heading: "Significant Figures",
      intuition:
        "A cheap kitchen scale reading '5 g' and an analytical balance reading '5.0000 g' are not saying the same thing — the second one is making a far stronger claim about how well it knows the mass. Significant figures are how a number quietly tells you how trustworthy it is. Reporting a calculated answer to ten digits when your ruler had millimeter marks is, in effect, lying about your precision.",
      formal:
        "Significant figures are the digits in a measurement that carry real information. Rules: all non-zero digits count; zeros between non-zeros count; leading zeros never count; trailing zeros count only if there is a decimal point. In multiplication/division, the result keeps the fewest significant figures of any input. In addition/subtraction, the result keeps the fewest decimal places. Round only at the end of a calculation.",
      workedExample: {
        prompt:
          "A block has mass 24.6 g and volume 8.0 cm³. Report its density with the correct significant figures.",
        solution:
          "Density = mass ÷ volume = 24.6 g ÷ 8.0 cm³ = 3.075 g/cm³.\n\nThe inputs have 3 sig figs (24.6) and 2 sig figs (8.0). Division keeps the fewest: 2 sig figs.\n\nRounded answer: 3.1 g/cm³.",
      },
      checkpoint: {
        question: "How many significant figures are in 0.004070?",
        options: ["3", "4", "5", "7"],
        correctIndex: 1,
        explanation:
          "Leading zeros (0.00…) don't count. The 4, 0, 7 count, and the final trailing 0 counts because there is a decimal point. That's 4, 0, 7, 0 → 4 significant figures.",
      },
    },
    {
      heading: "Dimensional Analysis: The Universal Tool",
      intuition:
        "Here's the single most useful trick in all of general chemistry: treat units like fractions that cancel. If you want to get from one unit to another, multiply by conversion factors arranged so the units you don't want cancel diagonally, leaving only the unit you do want. If the units come out right, the arithmetic almost always is too. You'll use this in every quantitative module ahead — it's worth over-learning now.",
      formal:
        "Dimensional analysis (the factor-label method) converts quantities by multiplying by ratios equal to 1 (conversion factors). Each factor is written so unwanted units cancel and the target unit survives. Because every conversion factor equals 1, the physical quantity is unchanged — only its unit representation changes.",
      keyEquation:
        "quantity × (desired unit / given unit) = same quantity, new unit",
      workedExample: {
        prompt: "Convert 2.5 kilograms to milligrams.",
        solution:
          "Chain factors so units cancel:\n\n2.5 kg × (1000 g / 1 kg) × (1000 mg / 1 g)\n\nThe kg cancels, then g cancels, leaving mg:\n\n= 2.5 × 1000 × 1000 mg = 2.5 × 10⁶ mg.",
      },
      checkpoint: {
        question:
          "To convert 500 mL to liters, you multiply by which conversion factor?",
        options: [
          "(1000 mL / 1 L)",
          "(1 L / 1000 mL)",
          "(1 mL / 1000 L)",
          "(100 mL / 1 L)",
        ],
        correctIndex: 1,
        explanation:
          "You want mL to cancel and L to remain, so mL must be on the bottom: 500 mL × (1 L / 1000 mL) = 0.5 L.",
      },
    },
  ],
  keyTerms: [
    { term: "Matter", definition: "Anything that has mass and occupies space." },
    { term: "Pure substance", definition: "Matter with a fixed, uniform composition — an element or a compound." },
    { term: "Mixture", definition: "Two or more substances physically combined; separable by physical means." },
    { term: "Physical change", definition: "A change in form or state that does not alter chemical identity." },
    { term: "Chemical change", definition: "A change that converts substances into new substances with different properties." },
    { term: "SI units", definition: "The international standard system of measurement units used in science." },
    { term: "Significant figures", definition: "The digits in a measurement that carry meaningful precision." },
    { term: "Dimensional analysis", definition: "Converting units by multiplying by conversion factors so unwanted units cancel." },
  ],
  quiz: [
    {
      question: "Which is a pure substance?",
      options: ["Air", "Brass", "Carbon dioxide", "Muddy water"],
      correctIndex: 2,
      explanation:
        "CO₂ is a compound — elements chemically bonded in a fixed ratio. Air and brass are homogeneous mixtures; muddy water is heterogeneous.",
    },
    {
      question: "Boiling water into steam is a:",
      options: [
        "Chemical change",
        "Physical change",
        "Nuclear change",
        "Change in chemical identity",
      ],
      correctIndex: 1,
      explanation:
        "Steam is still H₂O — only the physical state changed. No new substance forms, so it's a physical change.",
    },
    {
      question: "The SI base unit for the amount of a substance is the:",
      options: ["Gram", "Liter", "Mole", "Kelvin"],
      correctIndex: 2,
      explanation:
        "The mole is the SI base unit for amount of substance — the central counting unit you'll meet in the stoichiometry module.",
    },
    {
      question: "How many significant figures are in 3500. (with the decimal point shown)?",
      options: ["2", "3", "4", "5"],
      correctIndex: 2,
      explanation:
        "The explicit decimal point makes the trailing zeros significant: 3, 5, 0, 0 → 4 significant figures. Without the decimal point it would be ambiguous.",
    },
    {
      question: "25 °C expressed in kelvin is:",
      options: ["248.15 K", "273.15 K", "298.15 K", "25 K"],
      correctIndex: 2,
      explanation: "K = °C + 273.15 = 25 + 273.15 = 298.15 K.",
    },
    {
      question:
        "A measuring tool gives 9.87, 9.86, 9.88 g for a 5.00 g standard. The tool is:",
      options: [
        "Accurate but not precise",
        "Precise but not accurate",
        "Both accurate and precise",
        "Neither accurate nor precise",
      ],
      correctIndex: 1,
      explanation:
        "The readings are tightly clustered (precise) but far from the true 5.00 g (not accurate) — the signature of a systematic error.",
    },
    {
      question:
        "Using dimensional analysis, 3.0 m equals how many centimeters? (1 m = 100 cm)",
      options: ["0.030 cm", "30 cm", "300 cm", "3000 cm"],
      correctIndex: 2,
      explanation:
        "3.0 m × (100 cm / 1 m) = 300 cm. The meter units cancel, leaving centimeters.",
    },
    {
      question:
        "In the calculation 12.11 + 0.3, the answer should be reported as:",
      options: ["12.41", "12.4", "12", "12.410"],
      correctIndex: 1,
      explanation:
        "Addition keeps the fewest decimal places. 0.3 has one decimal place, so the sum 12.41 is rounded to 12.4.",
    },
  ],
};

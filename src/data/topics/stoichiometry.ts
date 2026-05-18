import type { Topic } from "./types";

export const topic: Topic = {
  slug: "stoichiometry",
  course: "gc1",
  title: "The Mole & Stoichiometry",
  tagline: "Atoms are too small and too numerous to count — so chemists learned to count them by weighing.",
  icon: "sigma",
  accent: "cyan",
  difficulty: "Intermediate",
  estMinutes: 40,
  bigIdea:
    "A balanced chemical equation is a recipe written in moles, and the mole is the unit that lets us count invisible atoms by weighing them.",
  overview:
    "This is the quantitative heart of general chemistry. You'll meet the mole — chemistry's counting unit — and learn why we count atoms by weighing them. From there you'll build the central conversion hub (mass ↔ moles ↔ particles), learn to balance equations so atoms are conserved, and use mole ratios to predict exactly how much product a reaction makes. We finish with limiting reactants, percent yield, and how to deduce a compound's formula from raw mass data. Almost every calculation here is the same idea wearing different clothes: get to moles, use the recipe, get back out.",
  sections: [
    {
      heading: "The Mole and Avogadro's Number",
      intuition:
        "A hardware store does not count out 4000 nails one by one. They weigh them. If one nail weighs 2 grams, then 8000 grams of nails is 4000 nails — counting by weighing. Atoms are far too small and too numerous to count individually, so chemists do exactly the same trick: they pick a huge fixed bundle size, weigh it, and count by mass. That bundle is the mole.",
      formal:
        "The mole (mol) is the SI unit for amount of substance. One mole of anything contains Avogadro's number of particles: 6.022×10²³. Just as a dozen always means 12 regardless of what is being counted, a mole always means 6.022×10²³ — whether of atoms, molecules, ions, or electrons. The mole is deliberately enormous because atoms are deliberately tiny: one mole of water is only about 18 mL, yet it contains 6.022×10²³ molecules.",
      keyEquation: "1 mol = 6.022×10²³ particles",
      workedExample: {
        prompt:
          "How many oxygen atoms are in 3.00 mol of oxygen atoms?",
        solution:
          "Start with the quantity in moles: 3.00 mol O.\n\nMultiply by Avogadro's number, written so that mol cancels:\n\n3.00 mol × (6.022×10²³ atoms / 1 mol)\n\n= 1.81×10²⁴ oxygen atoms.",
      },
      goDeeper: {
        heading: "Why 6.022×10²³ specifically?",
        body:
          "The number is not arbitrary in spirit, though its exact value was historically tied to the gram. The mole was originally defined so that one mole of carbon-12 atoms weighs exactly 12 grams — linking the atomic-mass scale to laboratory grams. Since the 2019 SI redefinition, the mole is defined by fixing Avogadro's constant at exactly 6.02214076×10²³ per mole, making it a defined counting constant rather than something derived from a carbon sample. For GC1, 6.022×10²³ is the working value.",
      },
      checkpoint: {
        question: "Which sample contains the most molecules?",
        options: [
          "0.5 mol of H₂O",
          "1 mol of CO₂",
          "2 mol of H₂",
          "They all contain the same number",
        ],
        correctIndex: 2,
        explanation:
          "A mole is a fixed count (6.022×10²³) regardless of the substance, so the sample with the most moles has the most molecules. 2 mol of H₂ is 1.2×10²⁴ molecules — more than 1 mol of CO₂ or 0.5 mol of H₂O.",
      },
    },
    {
      heading: "Molar Mass: The Mole as the Hub",
      intuition:
        "A recipe says '2 cups of flour,' but your scale reads grams. You need a conversion: how much does a cup of flour weigh? Molar mass is that conversion for chemistry. It tells you how many grams one mole of a substance weighs, so you can move freely between what the balance reads (grams) and what the equation cares about (moles). Picture the mole as a train station: mass arrives on one platform, particles on another, and everything must pass through the mole to get anywhere.",
      formal:
        "Molar mass is the mass of one mole of a substance, in grams per mole (g/mol). It is numerically equal to the atomic or formula mass: an element's molar mass is its atomic weight from the periodic table; a compound's molar mass is the sum of the molar masses of its atoms. The mole is the central hub of all stoichiometric conversions: mass converts to moles via molar mass, and moles convert to particles via Avogadro's number. You can never go directly from grams to particles — you must pass through moles.",
      keyEquation: "moles = mass ÷ molar mass",
      workedExample: {
        prompt:
          "How many molecules are in 36.0 g of water (H₂O)? Use H = 1.008 g/mol, O = 16.00 g/mol.",
        solution:
          "Step 1 — Molar mass of H₂O:\n\n2(1.008) + 16.00 = 18.02 g/mol.\n\nStep 2 — Convert mass to moles (mass ÷ molar mass):\n\n36.0 g ÷ 18.02 g/mol = 2.00 mol H₂O.\n\nStep 3 — Convert moles to molecules using Avogadro's number:\n\n2.00 mol × (6.022×10²³ molecules / 1 mol) = 1.20×10²⁴ molecules.\n\nNote the path: grams → moles → molecules. The mole was the unavoidable middle step.",
      },
      checkpoint: {
        question: "The molar mass of CO₂ (C = 12.01, O = 16.00 g/mol) is:",
        options: ["28.01 g/mol", "44.01 g/mol", "60.01 g/mol", "32.00 g/mol"],
        correctIndex: 1,
        explanation:
          "Sum the atoms: one C (12.01) + two O (2 × 16.00 = 32.00) = 44.01 g/mol. A compound's molar mass is just the sum of its atoms' molar masses.",
      },
    },
    {
      heading: "Balancing Chemical Equations",
      intuition:
        "Atoms are not created or destroyed in a reaction — they are only rearranged, like LEGO bricks taken apart and rebuilt into something new. If you start with 6 red bricks, you must end with 6 red bricks; they just sit in a different structure. A balanced equation is the bookkeeping that guarantees every atom that goes in comes back out. You adjust how many whole molecules react (coefficients) — you never edit a molecule's recipe (subscripts).",
      formal:
        "The law of conservation of mass requires that the number of atoms of each element be equal on both sides of a chemical equation. We balance by placing coefficients (whole-number multipliers) in front of formulas — never by changing subscripts, because changing a subscript changes the chemical identity of the substance. By convention, equations are balanced with the smallest whole-number coefficients. Coefficients are read directly as mole amounts.",
      keyEquation: "CH₄ + 2 O₂ → CO₂ + 2 H₂O",
      workedExample: {
        prompt:
          "Balance the combustion of propane: C₃H₈ + O₂ → CO₂ + H₂O.",
        solution:
          "Step 1 — Balance carbon. 3 C on the left, so put a 3 in front of CO₂:\n\nC₃H₈ + O₂ → 3 CO₂ + H₂O.\n\nStep 2 — Balance hydrogen. 8 H on the left, so 4 H₂O gives 8 H:\n\nC₃H₈ + O₂ → 3 CO₂ + 4 H₂O.\n\nStep 3 — Balance oxygen last (it appears in two products). Right side now has 3(2) + 4(1) = 10 O atoms. So we need 5 O₂:\n\nC₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.\n\nStep 4 — Check every element: C 3 = 3, H 8 = 8, O 10 = 10. Balanced with smallest whole numbers.",
      },
      goDeeper: {
        heading: "When fractions are unavoidable (then clear them)",
        body:
          "Some equations balance most easily through a fractional coefficient. For C₂H₆ + O₂ → CO₂ + H₂O, balancing C and H gives 2 CO₂ and 3 H₂O, requiring 7/2 O₂. A fractional coefficient is chemically sensible (you can speak of 3.5 mol of O₂), but convention prefers integers, so multiply the entire equation by 2: 2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O. This 'balance with a fraction, then double' move is a reliable trick for hydrocarbon combustion.",
      },
      checkpoint: {
        question:
          "Why can't you balance H₂ + O₂ → H₂O by writing H₂ + O₂ → H₂O₂?",
        options: [
          "Coefficients must be even numbers",
          "Changing the subscript creates a different substance (hydrogen peroxide)",
          "Oxygen cannot have a subscript of 2",
          "You can — that equation is correctly balanced",
        ],
        correctIndex: 1,
        explanation:
          "H₂O₂ is hydrogen peroxide, a completely different compound from water (H₂O). You may only adjust coefficients, never subscripts. The correct balance is 2 H₂ + O₂ → 2 H₂O.",
      },
    },
    {
      heading: "Mole Ratios and Mass-to-Mass Stoichiometry",
      intuition:
        "A pancake recipe says 1 egg per 2 cups of flour. That 1:2 ratio lets you scale up or predict: 6 eggs needs 12 cups of flour. The coefficients of a balanced equation are exactly this kind of ratio — but in moles. The catch is that you measure ingredients on a balance in grams, not in moles, so the full journey is always: grams of what you have → moles (divide by molar mass) → moles of what you want (use the recipe ratio) → grams of what you want (multiply by molar mass).",
      formal:
        "The coefficients in a balanced equation give the mole ratio between any two species. This ratio is the bridge that connects the amount of one substance to another. For a mass-to-mass problem the procedure is fixed: (1) convert grams of the given substance to moles using its molar mass; (2) multiply by the mole ratio from the balanced equation to get moles of the desired substance; (3) convert moles of the desired substance back to grams using its molar mass. The mole ratio is the only step that requires a balanced equation.",
      keyEquation:
        "grams A → mol A → (coefficient B / coefficient A) → mol B → grams B",
      workedExample: {
        prompt:
          "For N₂ + 3 H₂ → 2 NH₃, how many grams of ammonia (NH₃) form from 28.0 g of nitrogen (N₂)? Molar masses: N₂ = 28.02 g/mol, NH₃ = 17.03 g/mol.",
        solution:
          "Step 1 — Grams of N₂ to moles of N₂ (divide by molar mass):\n\n28.0 g ÷ 28.02 g/mol = 0.999 mol N₂ ≈ 1.00 mol N₂.\n\nStep 2 — Apply the mole ratio from the equation. The coefficients give 2 mol NH₃ per 1 mol N₂:\n\n1.00 mol N₂ × (2 mol NH₃ / 1 mol N₂) = 2.00 mol NH₃.\n\nStep 3 — Moles of NH₃ back to grams (multiply by molar mass):\n\n2.00 mol × 17.03 g/mol = 34.1 g NH₃.\n\nThe whole trip — grams → mol → ratio → mol → grams — is the master template for nearly every stoichiometry problem.",
      },
      checkpoint: {
        question:
          "For 2 H₂ + O₂ → 2 H₂O, the mole ratio used to find moles of H₂O from moles of H₂ is:",
        options: [
          "1 mol H₂O / 2 mol H₂",
          "2 mol H₂O / 2 mol H₂",
          "2 mol H₂O / 1 mol O₂",
          "1 mol H₂ / 2 mol H₂O",
        ],
        correctIndex: 1,
        explanation:
          "Read the coefficients directly: 2 H₂ produces 2 H₂O, so the ratio is 2 mol H₂O / 2 mol H₂ (a 1:1 relationship). You want H₂ to cancel and H₂O to remain, so H₂ goes on the bottom.",
      },
    },
    {
      heading: "Limiting Reactant and Percent Yield",
      intuition:
        "To build a sandwich you need 2 slices of bread and 1 slice of cheese. With 10 slices of bread but only 3 slices of cheese, you can make just 3 sandwiches — then you run out of cheese with 4 slices of bread sitting unused. Cheese is the limiting ingredient: it caps how much you can make, and the leftover bread is in excess. Reactions work the same way. And just as you might burn one sandwich and end up with fewer than 3, real reactions rarely deliver everything the math promises — hence percent yield.",
      formal:
        "The limiting reactant is the reactant that is completely consumed first; it determines the maximum amount of product (the theoretical yield). To find it, convert each reactant to moles, divide by its coefficient, and the smallest result is the limiting reactant. The actual yield is the amount actually obtained in the lab, always less than theoretical due to side reactions, incomplete reactions, and losses in handling. Percent yield measures efficiency.",
      keyEquation: "percent yield = (actual yield ÷ theoretical yield) × 100",
      workedExample: {
        prompt:
          "For N₂ + 3 H₂ → 2 NH₃, you react 1.0 mol N₂ with 1.0 mol H₂. (a) Which is limiting? (b) If 0.55 mol NH₃ is actually collected, what is the percent yield?",
        solution:
          "Step 1 — Find the limiting reactant. Divide each amount by its coefficient:\n\nN₂: 1.0 mol ÷ 1 = 1.0.   H₂: 1.0 mol ÷ 3 = 0.33.\n\nThe smaller value is H₂, so H₂ is the limiting reactant.\n\nStep 2 — Theoretical yield is set by the limiting reactant (H₂). Use the mole ratio 2 mol NH₃ / 3 mol H₂:\n\n1.0 mol H₂ × (2 mol NH₃ / 3 mol H₂) = 0.67 mol NH₃ (theoretical).\n\nStep 3 — Percent yield:\n\n(0.55 mol ÷ 0.67 mol) × 100 = 82%.",
      },
      goDeeper: {
        heading: "Excess reactant left over",
        body:
          "Once you know the limiting reactant, you can compute how much of the excess reactant survives. In the example, H₂ is limiting; 1.0 mol H₂ consumes 1.0 × (1 mol N₂ / 3 mol H₂) = 0.33 mol N₂. You started with 1.0 mol N₂, so 1.0 − 0.33 = 0.67 mol N₂ is left over unreacted. Tracking the excess matters in real synthesis: leftover reactant must often be separated, recycled, or disposed of, and it factors into the cost and green-chemistry analysis of an industrial process.",
      },
      checkpoint: {
        question:
          "A reaction has a theoretical yield of 50.0 g but only 40.0 g is collected. The percent yield is:",
        options: ["10.0%", "80.0%", "125%", "90.0%"],
        correctIndex: 1,
        explanation:
          "Percent yield = (actual ÷ theoretical) × 100 = (40.0 ÷ 50.0) × 100 = 80.0%. Percent yield is normally below 100% because of losses and side reactions.",
      },
    },
    {
      heading: "Empirical and Molecular Formulas",
      intuition:
        "Imagine a recipe whose proportions are 'twice as much sugar as butter,' with no absolute amounts given. That ratio is the empirical formula — the simplest whole-number ratio of atoms. The molecular formula is the actual recipe for one real molecule, which is always the empirical formula multiplied by some whole number. Glucose is C₆H₁₂O₆, but its simplest ratio is just CH₂O — same proportions, six times the size. To find a formula from lab data, you work backward from masses to a mole ratio.",
      formal:
        "The empirical formula is the smallest whole-number ratio of atoms in a compound; the molecular formula is the actual number of each atom in a molecule and is a whole-number multiple of the empirical formula. To determine an empirical formula from percent composition: assume a 100 g sample (so percentages become grams), convert each element's mass to moles, then divide all mole values by the smallest to get the simplest ratio. To get the molecular formula, divide the known molar mass by the empirical-formula mass; that integer multiplies every subscript.",
      keyEquation:
        "molecular formula = empirical formula × (molar mass ÷ empirical-formula mass)",
      workedExample: {
        prompt:
          "A compound is 40.0% C, 6.7% H, and 53.3% O by mass, with a molar mass of 180 g/mol. Find its empirical and molecular formulas. (C = 12.01, H = 1.008, O = 16.00 g/mol.)",
        solution:
          "Step 1 — Assume a 100 g sample, so the percentages become grams: 40.0 g C, 6.7 g H, 53.3 g O.\n\nStep 2 — Convert each mass to moles (mass ÷ molar mass):\n\nC: 40.0 ÷ 12.01 = 3.33 mol.   H: 6.7 ÷ 1.008 = 6.65 mol.   O: 53.3 ÷ 16.00 = 3.33 mol.\n\nStep 3 — Divide every mole value by the smallest (3.33):\n\nC: 3.33 ÷ 3.33 = 1.   H: 6.65 ÷ 3.33 ≈ 2.   O: 3.33 ÷ 3.33 = 1.\n\nEmpirical formula = CH₂O.\n\nStep 4 — Empirical-formula mass: 12.01 + 2(1.008) + 16.00 = 30.03 g/mol.\n\nStep 5 — Divide molar mass by empirical-formula mass:\n\n180 ÷ 30.03 ≈ 6.\n\nStep 6 — Multiply every subscript by 6:\n\nMolecular formula = C₆H₁₂O₆ (glucose).",
      },
      checkpoint: {
        question:
          "A compound's empirical formula is CH₂ (empirical mass 14 g/mol) and its molar mass is 56 g/mol. Its molecular formula is:",
        options: ["CH₂", "C₂H₄", "C₄H₈", "C₃H₆"],
        correctIndex: 2,
        explanation:
          "Divide molar mass by empirical-formula mass: 56 ÷ 14 = 4. Multiply each subscript by 4: C₄H₈. The molecular formula is always a whole-number multiple of the empirical formula.",
      },
    },
  ],
  keyTerms: [
    { term: "Mole", definition: "The SI unit for amount of substance; one mole contains 6.022×10²³ particles." },
    { term: "Avogadro's number", definition: "6.022×10²³ — the number of particles in one mole of any substance." },
    { term: "Molar mass", definition: "The mass of one mole of a substance, in grams per mole; numerically equal to its atomic or formula mass." },
    { term: "Coefficient", definition: "The whole-number multiplier in front of a formula in a balanced equation; read as moles." },
    { term: "Mole ratio", definition: "The ratio of coefficients between two species in a balanced equation; the bridge in stoichiometry." },
    { term: "Limiting reactant", definition: "The reactant consumed first; it caps the maximum amount of product (theoretical yield)." },
    { term: "Percent yield", definition: "Actual yield divided by theoretical yield, times 100 — a measure of reaction efficiency." },
    { term: "Empirical formula", definition: "The simplest whole-number ratio of atoms in a compound." },
  ],
  quiz: [
    {
      question: "How many atoms are in 2.0 mol of helium?",
      options: ["6.022×10²³", "1.2×10²⁴", "3.0×10²³", "2.0"],
      correctIndex: 1,
      explanation:
        "2.0 mol × 6.022×10²³ atoms/mol = 1.2×10²⁴ atoms. The mole is just a fixed count, so you multiply moles by Avogadro's number.",
    },
    {
      question: "What is the molar mass of NaOH? (Na = 22.99, O = 16.00, H = 1.008 g/mol)",
      options: ["23.99 g/mol", "40.00 g/mol", "39.00 g/mol", "56.00 g/mol"],
      correctIndex: 1,
      explanation:
        "Sum the atoms: 22.99 + 16.00 + 1.008 = 40.00 g/mol. A compound's molar mass is the sum of its constituent atoms' molar masses.",
    },
    {
      question: "How many moles are in 50.0 g of CaCO₃ (molar mass 100.09 g/mol)?",
      options: ["0.500 mol", "2.00 mol", "5.00 mol", "50.0 mol"],
      correctIndex: 0,
      explanation:
        "moles = mass ÷ molar mass = 50.0 g ÷ 100.09 g/mol = 0.500 mol. Mass always converts to moles by dividing by molar mass.",
    },
    {
      question: "When balancing an equation, you are only allowed to change the:",
      options: [
        "Subscripts in formulas",
        "Coefficients in front of formulas",
        "Chemical symbols",
        "Number of products",
      ],
      correctIndex: 1,
      explanation:
        "Only coefficients may change. Altering a subscript would change the substance itself (e.g., H₂O into H₂O₂), which is not allowed.",
    },
    {
      question:
        "Balance: Al + O₂ → Al₂O₃. The correct coefficients (Al, O₂, Al₂O₃) are:",
      options: ["1, 1, 1", "2, 3, 2", "4, 3, 2", "2, 2, 1"],
      correctIndex: 2,
      explanation:
        "4 Al + 3 O₂ → 2 Al₂O₃ gives Al: 4 = 4 and O: 6 = 6, using the smallest whole numbers. The 2,3,2 set leaves Al unbalanced (2 vs 4).",
    },
    {
      question:
        "For 2 H₂ + O₂ → 2 H₂O, how many moles of H₂O form from 4.0 mol of H₂ (excess O₂)?",
      options: ["2.0 mol", "4.0 mol", "8.0 mol", "1.0 mol"],
      correctIndex: 1,
      explanation:
        "Use the mole ratio 2 mol H₂O / 2 mol H₂ (1:1): 4.0 mol H₂ × (2/2) = 4.0 mol H₂O.",
    },
    {
      question:
        "Reacting 3 mol A with 3 mol B in A + 2 B → C, the limiting reactant is:",
      options: [
        "A, because there is less of it",
        "B, because dividing by its coefficient gives the smaller value",
        "Neither — they are in exact ratio",
        "Cannot be determined",
      ],
      correctIndex: 1,
      explanation:
        "Divide by coefficients: A → 3 ÷ 1 = 3; B → 3 ÷ 2 = 1.5. The smaller value is B, so B is limiting and runs out first.",
    },
    {
      question:
        "A compound is 80.0% C and 20.0% H by mass. Its empirical formula is: (C = 12.01, H = 1.008)",
      options: ["CH", "CH₂", "CH₃", "C₂H₅"],
      correctIndex: 2,
      explanation:
        "In 100 g: C = 80.0 ÷ 12.01 = 6.66 mol; H = 20.0 ÷ 1.008 = 19.8 mol. Divide by the smallest (6.66): C = 1, H ≈ 3 → CH₃.",
    },
  ],
};

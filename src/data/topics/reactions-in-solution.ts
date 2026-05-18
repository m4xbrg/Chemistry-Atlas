import type { Topic } from "./types";

export const topic: Topic = {
  slug: "reactions-in-solution",
  course: "gc1",
  title: "Reactions in Solution",
  tagline:
    "Most everyday chemistry happens in water — learn how compounds split into ions and recombine.",
  icon: "droplets",
  accent: "emerald",
  difficulty: "Intermediate",
  estMinutes: 35,
  bigIdea:
    "Most everyday chemistry happens in water, where compounds split into ions and recombine — precipitation, neutralization, and electron transfer are just the main ways that recombination plays out.",
  overview:
    "Water is the stage for the chemistry of life, the lab, and the kitchen sink. This module shows what really happens when a compound dissolves: many split into freely moving ions. Once you can picture that ionic soup, three big reaction types become easy to recognize — precipitation (ions pairing up into a solid), acid–base neutralization (H⁺ meeting OH⁻), and oxidation–reduction (electrons jumping between species). You'll finish with the bookkeeping that makes solution chemistry quantitative: molarity, dilution, and the idea behind a titration.",
  sections: [
    {
      heading: "Solutions and Electrolytes",
      intuition:
        "Drop a sugar cube and a salt crystal into two glasses of water. Both vanish — but they don't dissolve the same way. The sugar simply scatters as whole molecules, like marbles spreading across a floor. The salt does something stranger: each unit breaks into two charged pieces that drift apart. Stick a battery and a bulb in each glass and only the salt water lights it up, because moving charges are exactly what an electric current is. Same 'disappearing,' completely different result.",
      formal:
        "A solution is a homogeneous mixture of a solute dissolved in a solvent (usually water — an aqueous solution). When an ionic compound dissolves it dissociates into its component ions; many molecular acids ionize, producing ions from neutral molecules. A solute that produces ions in solution conducts electricity and is an electrolyte. Strong electrolytes (soluble salts, strong acids and bases) dissociate essentially completely; weak electrolytes (weak acids and bases) only partially ionize; non-electrolytes (sugar, ethanol) dissolve as intact neutral molecules and do not conduct. Dissociation is written, for example, as NaCl(s) → Na⁺(aq) + Cl⁻(aq).",
      keyEquation: "NaCl(s) → Na⁺(aq) + Cl⁻(aq)",
      workedExample: {
        prompt:
          "Classify each as a strong electrolyte, weak electrolyte, or non-electrolyte in water: (a) KBr, (b) glucose (C₆H₁₂O₆), (c) HCl, (d) acetic acid (the acid in vinegar).",
        solution:
          "(a) KBr is a soluble ionic salt → dissociates completely into K⁺ and Br⁻ → strong electrolyte.\n\n(b) Glucose is a molecular sugar; it dissolves as whole neutral molecules and makes no ions → non-electrolyte.\n\n(c) HCl is a strong acid; it ionizes essentially completely into H⁺ and Cl⁻ → strong electrolyte.\n\n(d) Acetic acid is a weak acid; only a small fraction of its molecules ionize at any moment → weak electrolyte.",
      },
      checkpoint: {
        question:
          "A solution conducts electricity only very weakly. The dissolved solute is most likely a:",
        options: [
          "Strong electrolyte",
          "Weak electrolyte",
          "Non-electrolyte",
          "Pure solvent",
        ],
        correctIndex: 1,
        explanation:
          "Weak conduction means a few ions are present but most of the solute stays as neutral molecules — the definition of a weak electrolyte. A strong electrolyte would conduct well; a non-electrolyte would not conduct at all.",
      },
    },
    {
      heading: "Precipitation Reactions",
      intuition:
        "Picture a crowded dance floor where everyone has a partner and everyone is moving freely — that's two dissolved salts mixed together, all their ions swimming around. Now imagine two particular people who, the instant they meet, lock arms and refuse to let go, dropping out of the crowd entirely. That clumped, insoluble solid that falls out is a precipitate. The ions that just keep dancing, unchanged, are spectators.",
      formal:
        "When two soluble ionic solutions are mixed, a precipitation reaction occurs if a new cation–anion pairing is insoluble. Solubility rules predict this: as a working set, compounds of Group 1 ions and NH₄⁺, plus all nitrates (NO₃⁻), are soluble; most chlorides, bromides, and iodides are soluble except those of Ag⁺, Pb²⁺, and Hg₂²⁺; most sulfates are soluble except those of Ba²⁺, Pb²⁺, and Ca²⁺; most carbonates, phosphates, hydroxides, and sulfides are insoluble. The reaction can be written three ways: the molecular equation (full neutral formulas), the complete ionic equation (every strong electrolyte split into ions), and the net ionic equation (only the species that actually change — spectator ions, present unchanged on both sides, are cancelled).",
      workedExample: {
        prompt:
          "Mixing aqueous silver nitrate and sodium chloride forms a white solid. Write the molecular, complete ionic, and net ionic equations.",
        solution:
          "By the solubility rules, AgCl is one of the insoluble chlorides, so it precipitates.\n\nMolecular equation:\nAgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)\n\nComplete ionic equation (split every aqueous strong electrolyte; the solid AgCl stays together):\nAg⁺(aq) + NO₃⁻(aq) + Na⁺(aq) + Cl⁻(aq) → AgCl(s) + Na⁺(aq) + NO₃⁻(aq)\n\nNa⁺ and NO₃⁻ appear unchanged on both sides — they are spectator ions and cancel.\n\nNet ionic equation:\nAg⁺(aq) + Cl⁻(aq) → AgCl(s)",
      },
      checkpoint: {
        question:
          "In the reaction of AgNO₃ with NaCl, which species are the spectator ions?",
        options: [
          "Ag⁺ and Cl⁻",
          "Na⁺ and NO₃⁻",
          "Ag⁺ and NO₃⁻",
          "There are no spectator ions",
        ],
        correctIndex: 1,
        explanation:
          "Na⁺ and NO₃⁻ are present, unchanged, on both sides of the complete ionic equation, so they cancel out. Ag⁺ and Cl⁻ are not spectators — they combine to form the AgCl precipitate.",
      },
    },
    {
      heading: "Acid–Base Reactions",
      intuition:
        "Think of an acid as something that hands out a tiny, reactive 'sour token' (H⁺) when it dissolves, and a base as something that hands out a 'bitter, slippery token' (OH⁻). Stir a strong acid into a strong base and the two tokens grab each other and form plain water, while the leftover partners pair up into a salt. That's why the violently sour and the caustically basic can cancel each other out into something as mild as salt water.",
      formal:
        "In the Arrhenius model, an acid produces H⁺ ions in water and a base produces OH⁻ ions. Strong acids and strong bases ionize essentially completely (HCl, HNO₃, H₂SO₄; NaOH, KOH); weak acids and weak bases ionize only partially (acetic acid, ammonia). A neutralization reaction is the reaction of an acid with a base to produce a salt and water, for example HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l). The H⁺ from the acid combines with OH⁻ from the base to form water; the remaining ions form the salt. (Exactly how far a weak acid ionizes, and how to calculate the resulting pH, is the subject of the acid–base equilibrium module in GC2.)",
      keyEquation: "HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)",
      workedExample: {
        prompt:
          "Nitric acid (HNO₃) reacts with potassium hydroxide (KOH). Identify the salt and water produced and write the net ionic equation for the neutralization.",
        solution:
          "Molecular equation: HNO₃(aq) + KOH(aq) → KNO₃(aq) + H₂O(l). The salt is potassium nitrate, KNO₃.\n\nBoth HNO₃ (strong acid) and KOH (strong base) are strong electrolytes, so split them; KNO₃ is a soluble salt, so split it too.\n\nComplete ionic: H⁺(aq) + NO₃⁻(aq) + K⁺(aq) + OH⁻(aq) → K⁺(aq) + NO₃⁻(aq) + H₂O(l)\n\nK⁺ and NO₃⁻ are spectators and cancel.\n\nNet ionic equation: H⁺(aq) + OH⁻(aq) → H₂O(l) — the same equation for any strong-acid / strong-base neutralization.",
      },
      checkpoint: {
        question:
          "The reaction HBr(aq) + NaOH(aq) → NaBr(aq) + H₂O(l) is best classified as a:",
        options: [
          "Precipitation reaction",
          "Neutralization (acid–base) reaction",
          "Oxidation–reduction reaction",
          "Non-electrolyte dissolution",
        ],
        correctIndex: 1,
        explanation:
          "An acid (HBr) reacts with a base (NaOH) to form a salt (NaBr) and water — the defining pattern of a neutralization reaction. No solid precipitates and no element changes oxidation state.",
      },
    },
    {
      heading: "Oxidation–Reduction Basics",
      intuition:
        "Some reactions aren't about pairing ions or trading H⁺ — they're about literally passing electrons from one species to another, like one person handing cash to another. The one who gives the electrons away is 'oxidized'; the one who receives them is 'reduced.' A handy memory hook: OIL RIG — Oxidation Is Loss, Reduction Is Gain (of electrons). To track who gained and who lost, chemists put a running 'charge tally' called an oxidation number on each atom and watch how it changes.",
      formal:
        "An oxidation–reduction (redox) reaction transfers electrons between species. Oxidation is loss of electrons (oxidation number increases); reduction is gain of electrons (oxidation number decreases) — OIL RIG. The species that is oxidized is the reducing agent (it donates electrons); the species that is reduced is the oxidizing agent (it accepts electrons). Oxidation-number rules: a free element is 0; a monatomic ion equals its charge; oxygen is usually −2 (−1 in peroxides); hydrogen is usually +1 (−1 with metals); fluorine is always −1; the sum of oxidation numbers equals the overall charge (zero for a neutral compound).",
      keyEquation: "Oxidation: loses e⁻ (number ↑)   Reduction: gains e⁻ (number ↓)",
      workedExample: {
        prompt:
          "In the reaction Zn(s) + 2 HCl(aq) → ZnCl₂(aq) + H₂(g), assign oxidation numbers and identify what is oxidized, what is reduced, and the oxidizing and reducing agents.",
        solution:
          "Assign oxidation numbers. Reactants: Zn is a free element → 0. In HCl, H is +1 and Cl is −1.\n\nProducts: in ZnCl₂, Cl is −1, so Zn must be +2 to make the compound neutral. In H₂, hydrogen is a free element → 0.\n\nTrack the changes: Zn goes 0 → +2 (number increases → loses electrons → oxidized). H goes +1 → 0 (number decreases → gains electrons → reduced). Cl stays −1 throughout (a spectator here).\n\nConclusion: Zn is oxidized, so Zn is the reducing agent. The H⁺ in HCl is reduced, so HCl is the oxidizing agent.",
      },
      goDeeper: {
        heading: "Half-reactions and balancing redox",
        body:
          "A redox reaction can be split into two half-reactions — one showing the oxidation (electrons as a product) and one showing the reduction (electrons as a reactant) — for example Zn → Zn²⁺ + 2 e⁻ and 2 H⁺ + 2 e⁻ → H₂. Balancing complex redox equations (especially in acidic or basic solution, balancing O with H₂O and H with H⁺) and connecting electron transfer to voltage and batteries is the heart of electrochemistry, a major GC2 module. For GC1 you only need to recognize a redox reaction and identify the agents.",
      },
      checkpoint: {
        question:
          "In Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), which species is the oxidizing agent?",
        options: [
          "Zn(s), because it loses electrons",
          "Cu²⁺(aq), because it is reduced and accepts electrons",
          "Zn²⁺(aq), because its charge increased",
          "Cu(s), because it is the product",
        ],
        correctIndex: 1,
        explanation:
          "Cu²⁺ goes from +2 to 0 — it gains electrons (is reduced), so it is the oxidizing agent (it causes the other species to be oxidized). Zn goes 0 → +2, so Zn is oxidized and is the reducing agent.",
      },
    },
    {
      heading: "Solution Concentration & Titration",
      intuition:
        "Saying a glass 'contains sugar' is as useless as saying a reaction needs '2 of sugar' — how much, in how much water? Concentration answers that. Molarity is just a recipe ratio: moles of solute per liter of solution, the same idea as 'scoops of mix per pitcher.' Dilution is adding water without adding any more solute: the same number of scoops now spread through a bigger pitcher, so it gets weaker — that's all M₁V₁ = M₂V₂ says. A titration uses this carefully: you slowly add a solution of known concentration to a measured unknown until the reaction is exactly complete, then back-calculate the unknown.",
      formal:
        "Molarity (M) is the concentration of a solution defined as moles of solute divided by liters of solution: M = mol ÷ L. Rearranged, moles = M × V (with V in liters). In a dilution, solvent is added but the moles of solute are unchanged, so the moles before equal the moles after: M₁V₁ = M₂V₂, where subscript 1 is the concentrated stock and 2 is the diluted solution. A titration delivers a reactant of accurately known concentration (the titrant) from a buret into a measured volume of the solution of unknown concentration until the reaction reaches its equivalence point (in acid–base titrations, where moles of H⁺ equal moles of OH⁻); the known volumes and the reaction stoichiometry then give the unknown concentration.",
      keyEquation: "M = mol ÷ L      M₁V₁ = M₂V₂",
      workedExample: {
        prompt:
          "(a) What is the molarity of a solution made by dissolving 0.50 mol NaCl in enough water to make 0.250 L of solution? (b) What volume of 6.0 M HCl stock is needed to prepare 500. mL of 0.50 M HCl?",
        solution:
          "(a) Use M = mol ÷ L directly.\n\nM = 0.50 mol ÷ 0.250 L = 2.0 M NaCl.\n\n(b) This is a dilution, so use M₁V₁ = M₂V₂ with M₁ = 6.0 M (stock), M₂ = 0.50 M, V₂ = 500. mL = 0.500 L. Solve for V₁.\n\nV₁ = (M₂V₂) ÷ M₁ = (0.50 M × 0.500 L) ÷ 6.0 M = 0.25 mol ÷ 6.0 M = 0.042 L.\n\nThat is about 42 mL of the 6.0 M stock, then add water up to a total of 500. mL.",
      },
      checkpoint: {
        question:
          "You dilute 100. mL of 2.0 M solution to a final volume of 400. mL. The new concentration is:",
        options: ["8.0 M", "2.0 M", "0.50 M", "0.25 M"],
        correctIndex: 2,
        explanation:
          "Using M₁V₁ = M₂V₂: M₂ = (2.0 M × 100. mL) ÷ 400. mL = 0.50 M. Volumes can stay in mL here because the units cancel in the ratio. The solution is four times more dilute, as expected.",
      },
    },
  ],
  keyTerms: [
    {
      term: "Solute / solvent",
      definition:
        "The substance being dissolved (solute) and the substance doing the dissolving (solvent — usually water).",
    },
    {
      term: "Dissociation",
      definition:
        "The separation of an ionic compound into its free, mobile ions when it dissolves in water.",
    },
    {
      term: "Electrolyte",
      definition:
        "A solute that produces ions in solution and therefore conducts electricity; strong, weak, or non- by extent of ionization.",
    },
    {
      term: "Precipitate",
      definition:
        "An insoluble solid that forms and drops out of solution when two soluble solutions are mixed.",
    },
    {
      term: "Net ionic equation",
      definition:
        "An equation showing only the species that actually change, with spectator ions cancelled.",
    },
    {
      term: "Spectator ion",
      definition:
        "An ion present unchanged on both sides of an ionic equation; it does not take part in the reaction.",
    },
    {
      term: "Neutralization",
      definition:
        "The reaction of an acid with a base to produce a salt and water.",
    },
    {
      term: "Molarity (M)",
      definition:
        "Concentration expressed as moles of solute per liter of solution: M = mol ÷ L.",
    },
  ],
  quiz: [
    {
      question: "Why does table salt dissolved in water conduct electricity?",
      options: [
        "Water itself is a strong conductor",
        "NaCl dissociates into mobile Na⁺ and Cl⁻ ions that carry charge",
        "Sugar-like molecules carry the current",
        "The salt reacts chemically with the water to make metal",
      ],
      correctIndex: 1,
      explanation:
        "NaCl is a strong electrolyte: it dissociates into Na⁺ and Cl⁻ ions. Those free-moving charges are what an electric current is, so the solution conducts.",
    },
    {
      question:
        "Which compound is INSOLUBLE in water according to the common solubility rules?",
      options: ["NaNO₃", "KCl", "AgCl", "(NH₄)₂SO₄"],
      correctIndex: 2,
      explanation:
        "Most chlorides are soluble, but silver chloride is one of the key exceptions (along with Pb²⁺ and Hg₂²⁺ chlorides). Nitrates and Group 1 / ammonium salts are soluble.",
    },
    {
      question:
        "In a net ionic equation, spectator ions are:",
      options: [
        "Written with their full molecular formula",
        "Omitted because they are unchanged on both sides",
        "Always the precipitate",
        "The only species shown",
      ],
      correctIndex: 1,
      explanation:
        "Spectator ions appear unchanged on both sides of the complete ionic equation, so they cancel and are left out of the net ionic equation, which shows only the species that actually react.",
    },
    {
      question:
        "An Arrhenius acid is a substance that, in water, produces:",
      options: ["OH⁻ ions", "H⁺ ions", "Na⁺ ions", "Only neutral molecules"],
      correctIndex: 1,
      explanation:
        "In the Arrhenius model an acid produces H⁺ ions in aqueous solution; a base produces OH⁻ ions. Their reaction (H⁺ + OH⁻ → H₂O) is neutralization.",
    },
    {
      question:
        "The net ionic equation for any strong-acid / strong-base neutralization is:",
      options: [
        "Na⁺ + Cl⁻ → NaCl",
        "H⁺ + OH⁻ → H₂O",
        "H₂O → H⁺ + OH⁻",
        "Acid + base → 2 salts",
      ],
      correctIndex: 1,
      explanation:
        "After cancelling the spectator ions, every strong-acid / strong-base neutralization reduces to the same essential reaction: H⁺(aq) + OH⁻(aq) → H₂O(l).",
    },
    {
      question:
        "In Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g), magnesium is:",
      options: [
        "Reduced; it is the oxidizing agent",
        "Oxidized; it is the reducing agent",
        "Unchanged; it is a spectator",
        "Both oxidized and reduced",
      ],
      correctIndex: 1,
      explanation:
        "Mg goes from 0 to +2 — it loses electrons, so it is oxidized (OIL). A species that is oxidized donates electrons, making it the reducing agent.",
    },
    {
      question:
        "What is the molarity of a solution containing 0.40 mol of solute in 2.0 L of solution?",
      options: ["0.20 M", "0.80 M", "2.0 M", "5.0 M"],
      correctIndex: 0,
      explanation:
        "M = mol ÷ L = 0.40 mol ÷ 2.0 L = 0.20 M. Molarity is simply the moles-per-liter recipe ratio.",
    },
    {
      question:
        "To dilute 50. mL of 4.0 M HCl to 2.0 M, the final total volume should be:",
      options: ["25 mL", "50 mL", "100 mL", "200 mL"],
      correctIndex: 2,
      explanation:
        "Using M₁V₁ = M₂V₂: V₂ = (M₁V₁) ÷ M₂ = (4.0 M × 50. mL) ÷ 2.0 M = 100 mL. Halving the concentration requires doubling the volume.",
    },
  ],
};

import type { Topic } from "./types";

export const topic: Topic = {
  slug: "thermochemistry",
  course: "gc1",
  title: "Thermochemistry",
  tagline: "Every chemical reaction is also an energy transaction — thermochemistry is how you read the receipt.",
  icon: "thermometer",
  accent: "rose",
  difficulty: "Intermediate",
  estMinutes: 35,
  bigIdea:
    "Every reaction stores or releases energy because breaking and forming bonds costs and pays energy — and because enthalpy depends only on the start and end states, we can add reactions together like ledger entries.",
  overview:
    "Hand warmers get hot, instant ice packs get cold, and burning fuel powers everything from a campfire to a rocket. This module is about the heat that flows whenever matter changes. You'll define energy, heat, and work; meet enthalpy (ΔH) and its all-important sign convention; measure heat in the lab with calorimetry; use Hess's law to add reactions like a ledger; and finally compute reaction enthalpies from tabulated heats of formation. (Whether a reaction happens on its own — spontaneity, entropy, free energy — is the job of a later GC2 module; here we only account for the heat.)",
  sections: [
    {
      heading: "Energy, Heat & Work",
      intuition:
        "Crack and shake a chemical hand warmer and it gets hot in your glove — energy flowing out of the reaction and into your cold hands. Snap an instant ice pack and it turns frigid — energy flowing the other way, out of your hand and into the pack. That direction of flow is the whole story: a reaction either pours energy out into its surroundings (you feel it get warm) or pulls energy in from them (you feel it get cold). Heat is just energy on the move because of a temperature difference.",
      formal:
        "Energy is the capacity to do work or transfer heat. We split the universe into the system (the reaction we care about) and the surroundings (everything else — the beaker, the air, your hand). Energy crosses that boundary as heat (q, energy transferred due to a temperature difference) or work (w, energy transferred by a force acting through a distance; in chemistry, often pressure-volume work as gases expand). The SI unit of energy is the joule (J); 1 kJ = 1000 J. The older calorie (cal) is still common: 1 cal = 4.184 J, and the food Calorie is 1 kcal = 1000 cal. An exothermic process releases energy to the surroundings (surroundings warm up); an endothermic process absorbs energy from the surroundings (surroundings cool down).",
      keyEquation: "1 cal = 4.184 J      1 kJ = 1000 J      1 Cal (food) = 1 kcal",
      checkpoint: {
        question:
          "An instant cold pack drops to 2 °C when activated, chilling the surrounding water and your skin. The dissolution process inside it is:",
        options: [
          "Exothermic — it releases energy to the surroundings",
          "Endothermic — it absorbs energy from the surroundings",
          "Neither, since temperature changed",
          "Exothermic, because the pack itself feels cold",
        ],
        correctIndex: 1,
        explanation:
          "The surroundings (water, your skin) lose energy and cool down, which means the system absorbed that energy — that is endothermic. The pack feeling cold is exactly the symptom of energy flowing into the system, not out of it.",
      },
    },
    {
      heading: "Enthalpy (ΔH)",
      intuition:
        "Most reactions you'll ever run happen in an open beaker, exposed to the constant push of the atmosphere. Enthalpy is simply the bookkeeping name for the heat of a reaction under those everyday open-air (constant-pressure) conditions. Think of it like the elevation change on a hike: ΔH is the energy difference between where the chemicals started (reactants) and where they ended (products). Burning fuel rolls downhill — energy released, you feel heat. Charging a cold pack climbs uphill — energy absorbed.",
      formal:
        "Enthalpy (H) is the heat content of a system at constant pressure; we never measure H directly, only its change, ΔH = H(products) − H(reactants), which equals the heat exchanged at constant pressure (ΔH = q at constant P). Sign convention: ΔH < 0 means the products hold less energy than the reactants, so energy was released — exothermic. ΔH > 0 means the products hold more energy, so energy was absorbed — endothermic. A reaction energy diagram plots energy on the vertical axis: in an exothermic reaction the products sit below the reactants (the gap is released as heat); in an endothermic reaction the products sit above. ΔH is an extensive quantity — doubling the amount of reactant doubles ΔH — and reversing a reaction flips the sign of ΔH.",
      keyEquation: "ΔH = H(products) − H(reactants)      ΔH < 0 exothermic, ΔH > 0 endothermic",
      workedExample: {
        prompt:
          "The combustion of methane releases 890 kJ per mole: CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l), ΔH = −890 kJ. (a) Is this exothermic or endothermic? (b) What is ΔH for burning 0.50 mol of CH₄? (c) What is ΔH for the reverse reaction (per mole)?",
        solution:
          "(a) ΔH is negative (−890 kJ), so energy is released to the surroundings → exothermic. This matches everyday experience: a methane (natural gas) flame is hot.\n\n(b) ΔH scales with amount. For 0.50 mol: ΔH = 0.50 × (−890 kJ) = −445 kJ.\n\n(c) Reversing a reaction flips the sign: for CO₂(g) + 2 H₂O(l) → CH₄(g) + 2 O₂(g), ΔH = +890 kJ per mole (now endothermic — you would have to put that energy back in).",
      },
      checkpoint: {
        question:
          "On a reaction energy diagram, the products lie clearly below the reactants. This reaction is:",
        options: [
          "Endothermic, ΔH > 0",
          "Exothermic, ΔH < 0",
          "Endothermic, ΔH < 0",
          "Impossible to classify from a diagram",
        ],
        correctIndex: 1,
        explanation:
          "Products below reactants means the products hold less energy, so the difference H(products) − H(reactants) is negative — ΔH < 0 — and that released energy leaves as heat. That is the definition of exothermic.",
      },
    },
    {
      heading: "Calorimetry",
      intuition:
        "How do you actually measure a reaction's heat? You let it dump that heat into something simple — usually water — and watch the water's temperature climb (or fall). Water is the perfect thermometer-by-proxy: it takes a famously large amount of energy to warm water even a little (which is why a pool stays cold long after the air is hot, and why coastal towns have mild climates). Measure how much the water warmed, and you've measured the heat the reaction released.",
      formal:
        "Calorimetry measures heat flow by tracking the temperature change of a known mass of a substance (usually water). The governing equation is q = m·c·ΔT, where q is heat (J), m is mass (g), c is the specific heat capacity (J·g⁻¹·°C⁻¹ — the energy to raise 1 g by 1 °C), and ΔT = T(final) − T(initial). Water's specific heat is 4.184 J·g⁻¹·°C⁻¹, unusually large. In a constant-pressure (coffee-cup) calorimeter the heat absorbed by the water equals the heat released by the reaction with the opposite sign: q(reaction) = −q(water). A positive q means the substance gained heat; a negative q means it lost heat.",
      keyEquation: "q = m·c·ΔT      (c of water = 4.184 J·g⁻¹·°C⁻¹)",
      workedExample: {
        prompt:
          "A reaction releases heat into 250.0 g of water in a coffee-cup calorimeter, raising the water's temperature from 22.0 °C to 31.5 °C. How much heat (in kJ) did the reaction release?",
        solution:
          "Find the temperature change: ΔT = T(final) − T(initial) = 31.5 °C − 22.0 °C = 9.5 °C.\n\nApply q = m·c·ΔT to the water: q(water) = (250.0 g)(4.184 J·g⁻¹·°C⁻¹)(9.5 °C) = 9.94 × 10³ J ≈ 9.9 kJ.\n\nThe water gained this energy, so q(water) is positive (+9.9 kJ). By conservation of energy the reaction lost it: q(reaction) = −q(water) = −9.9 kJ.\n\nInterpretation: the negative sign confirms the reaction is exothermic — it released about 9.9 kJ of heat into the water.",
      },
      checkpoint: {
        question:
          "It takes more energy to heat 100 g of water by 10 °C than to heat 100 g of copper (c = 0.385 J·g⁻¹·°C⁻¹) by the same 10 °C because water has a:",
        options: [
          "Larger mass",
          "Larger specific heat capacity",
          "Smaller specific heat capacity",
          "Larger temperature change",
        ],
        correctIndex: 1,
        explanation:
          "With equal mass and equal ΔT, q = m·c·ΔT depends only on c. Water's specific heat (4.184) is more than ten times copper's (0.385), so storing the same temperature rise in water demands far more energy.",
      },
    },
    {
      heading: "Hess's Law",
      intuition:
        "Imagine hiking from a trailhead to a summit. The net change in your elevation depends only on the height of the trailhead and the height of the summit — not on whether you took the short steep path or the long winding switchbacks. Enthalpy works exactly the same way: the total heat of a reaction depends only on the starting and ending substances, not on the route between them. So if a reaction is hard to measure directly, you can build it by adding up other reactions whose enthalpies you already know — the answer comes out the same.",
      formal:
        "Enthalpy is a state function: ΔH depends only on the initial and final states, not on the pathway. Hess's law follows directly — if a reaction can be written as the sum of two or more steps, its overall ΔH is the sum of the ΔH values of those steps. Two manipulation rules make this work: (1) if you reverse a reaction, change the sign of its ΔH; (2) if you multiply a reaction by a factor, multiply its ΔH by the same factor. Arrange the known reactions so that intermediate species cancel, then add the equations and add the enthalpies.",
      keyEquation: "ΔH(overall) = ΔH₁ + ΔH₂ + ⋯      (reverse → flip sign; ×n → ×n)",
      workedExample: {
        prompt:
          "Find ΔH for C(s) + ½ O₂(g) → CO(g) given:\n(1) C(s) + O₂(g) → CO₂(g), ΔH₁ = −393.5 kJ\n(2) CO(g) + ½ O₂(g) → CO₂(g), ΔH₂ = −283.0 kJ",
        solution:
          "Goal: C(s) + ½ O₂(g) → CO(g). We need C(s) as a reactant and CO(g) as a product.\n\nReaction (1) already has C(s) as a reactant — keep it as is: C(s) + O₂(g) → CO₂(g), ΔH = −393.5 kJ.\n\nReaction (2) has CO(g) as a reactant, but we need it as a product — reverse it and flip the sign: CO₂(g) → CO(g) + ½ O₂(g), ΔH = +283.0 kJ.\n\nAdd the two equations. CO₂(g) appears as a product in the first and a reactant in the second, so it cancels; one ½ O₂ also cancels: C(s) + O₂(g) → CO(g) + ½ O₂(g) simplifies to C(s) + ½ O₂(g) → CO(g).\n\nAdd the enthalpies: ΔH = (−393.5 kJ) + (+283.0 kJ) = −110.5 kJ. The formation of CO from its elements is exothermic.",
      },
      checkpoint: {
        question:
          "Hess's law is valid because enthalpy is a state function, which means ΔH:",
        options: [
          "Depends on the reaction pathway taken",
          "Depends only on the initial and final states",
          "Is always negative",
          "Can only be measured, never calculated",
        ],
        correctIndex: 1,
        explanation:
          "A state function depends only on the start and end states, not the route between them — exactly like net elevation change on a hike. That path-independence is what lets us add reactions together to reach a target ΔH.",
      },
    },
    {
      heading: "Standard Enthalpies of Formation",
      intuition:
        "Instead of running a Hess's-law puzzle every time, chemists tabulated one reference number for each compound: the heat to build one mole of it from scratch — from the pure elements. With that table you can price any reaction like a shopping receipt: add up what the products are 'worth' to assemble, subtract what the reactants were 'worth', and the difference is the reaction's heat. Burning fuel works because the products (CO₂, H₂O) are far cheaper to build than the fuel was — energy is released as change.",
      formal:
        "The standard enthalpy of formation, ΔH°f, is the enthalpy change when one mole of a compound forms from its elements in their standard states (most stable form at 1 bar, and a specified temperature, usually 298 K). By definition, an element already in its standard state has ΔH°f = 0 (e.g., O₂(g), C(graphite), H₂(g) are all zero). For any reaction: ΔH°rxn = Σ ΔH°f(products) − Σ ΔH°f(reactants), where each ΔH°f is multiplied by that species' stoichiometric coefficient. The 'products minus reactants' order is essential — reversing it flips the sign.",
      keyEquation: "ΔH°rxn = Σ ΔH°f(products) − Σ ΔH°f(reactants)      (ΔH°f of an element = 0)",
      workedExample: {
        prompt:
          "Calculate ΔH°rxn for the combustion of methane:\nCH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)\nGiven ΔH°f: CH₄(g) = −74.8 kJ/mol; O₂(g) = 0; CO₂(g) = −393.5 kJ/mol; H₂O(l) = −285.8 kJ/mol.",
        solution:
          "Sum the products, each times its coefficient: Σ ΔH°f(products) = [1 × (−393.5)] + [2 × (−285.8)] = −393.5 + (−571.6) = −965.1 kJ.\n\nSum the reactants: Σ ΔH°f(reactants) = [1 × (−74.8)] + [2 × 0] = −74.8 kJ. (O₂ is an element in its standard state, so its ΔH°f is 0.)\n\nApply the formula: ΔH°rxn = Σ ΔH°f(products) − Σ ΔH°f(reactants) = (−965.1 kJ) − (−74.8 kJ) = −890.3 kJ.\n\nThe large negative value confirms methane combustion is strongly exothermic — consistent with the −890 kJ we used earlier in the enthalpy section.",
      },
      goDeeper: {
        heading: "Estimating ΔH from bond enthalpies (above GC1)",
        body:
          "There is a second, approximate route to a reaction enthalpy that exposes the underlying physics: bond breaking always costs energy (endothermic) and bond forming always releases energy (exothermic). Using average bond enthalpies, ΔH(rxn) ≈ Σ (bonds broken in reactants) − Σ (bonds formed in products). For methane combustion you would total the energy to break all C–H and O=O bonds, subtract the energy released forming the C=O and O–H bonds, and land near −800 kJ — close to, but not equal to, the −890 kJ from formation enthalpies. The discrepancy is expected: bond enthalpies are averages across many molecules, and this estimate ignores phase changes (e.g., H₂O as liquid vs. gas). Formation-enthalpy data are exact for the specific substances; bond enthalpies trade accuracy for insight into why a reaction releases or absorbs heat.",
      },
      checkpoint: {
        question: "In the equation ΔH°rxn = Σ ΔH°f(products) − Σ ΔH°f(reactants), the ΔH°f of O₂(g) is:",
        options: [
          "Found in a table; it varies with temperature",
          "Exactly 0, because O₂ is an element in its standard state",
          "Equal to the bond enthalpy of the O=O bond",
          "Negative, because forming O₂ releases energy",
        ],
        correctIndex: 1,
        explanation:
          "The standard enthalpy of formation is defined as forming a substance from its elements in their standard states. O₂(g) is already an element in its standard state, so 'forming' it from itself involves no change — ΔH°f = 0 by definition.",
      },
    },
  ],
  keyTerms: [
    { term: "System & surroundings", definition: "The system is the reaction under study; the surroundings are everything else energy can flow to or from." },
    { term: "Heat (q)", definition: "Energy transferred between system and surroundings because of a temperature difference; measured in joules." },
    { term: "Exothermic", definition: "A process that releases energy to the surroundings; ΔH < 0 (the surroundings warm up)." },
    { term: "Endothermic", definition: "A process that absorbs energy from the surroundings; ΔH > 0 (the surroundings cool down)." },
    { term: "Enthalpy (ΔH)", definition: "The heat exchanged by a reaction at constant pressure; ΔH = H(products) − H(reactants)." },
    { term: "Specific heat (c)", definition: "The energy needed to raise the temperature of 1 g of a substance by 1 °C; water's is 4.184 J·g⁻¹·°C⁻¹." },
    { term: "Hess's law", definition: "Because enthalpy is a state function, the ΔH of an overall reaction equals the sum of the ΔH values of any steps that add up to it." },
    { term: "Standard enthalpy of formation (ΔH°f)", definition: "The enthalpy change to form one mole of a compound from its elements in their standard states; zero for an element in its standard state." },
  ],
  quiz: [
    {
      question: "A reaction warms its beaker and surrounding air. The reaction is:",
      options: [
        "Endothermic, ΔH > 0",
        "Exothermic, ΔH < 0",
        "Endothermic, ΔH < 0",
        "Neither — heat is not enthalpy",
      ],
      correctIndex: 1,
      explanation:
        "Energy flowed from the system into the surroundings (they warmed up), so the system lost energy: that is exothermic, and ΔH is negative.",
    },
    {
      question: "Which energy quantity equals 1000 joules?",
      options: ["1 calorie", "1 kJ", "1 food Calorie", "4.184 J"],
      correctIndex: 1,
      explanation:
        "By definition 1 kJ = 1000 J. A calorie is 4.184 J, and a food Calorie (kcal) is 4184 J — both different from 1000 J.",
    },
    {
      question:
        "For N₂(g) + 3 H₂(g) → 2 NH₃(g), ΔH = −92 kJ. What is ΔH for 2 NH₃(g) → N₂(g) + 3 H₂(g)?",
      options: ["−92 kJ", "+92 kJ", "−184 kJ", "0 kJ"],
      correctIndex: 1,
      explanation:
        "Reversing a reaction flips the sign of ΔH while keeping its magnitude. The forward reaction is exothermic (−92 kJ), so the reverse is endothermic: +92 kJ.",
    },
    {
      question:
        "How much heat is needed to warm 50.0 g of water from 20.0 °C to 30.0 °C? (c = 4.184 J·g⁻¹·°C⁻¹)",
      options: ["209 J", "2090 J", "2.09 J", "20 900 J"],
      correctIndex: 1,
      explanation:
        "q = m·c·ΔT = (50.0 g)(4.184 J·g⁻¹·°C⁻¹)(10.0 °C) = 2092 J ≈ 2090 J. The water gains heat, so q is positive.",
    },
    {
      question: "Hess's law works because enthalpy is a state function, meaning ΔH:",
      options: [
        "Depends on the path taken",
        "Depends only on initial and final states",
        "Is the same for every reaction",
        "Cannot be added or subtracted",
      ],
      correctIndex: 1,
      explanation:
        "A state function's change depends only on where you start and end — like net elevation on a hike — so reactions can be added together to find an overall ΔH regardless of route.",
    },
    {
      question: "The standard enthalpy of formation of N₂(g) at 298 K is:",
      options: [
        "A large negative number",
        "Exactly 0",
        "Equal to the N≡N bond enthalpy",
        "Different in every table",
      ],
      correctIndex: 1,
      explanation:
        "N₂(g) is the standard state of the element nitrogen, so by definition its ΔH°f is exactly zero — there is no change in forming it from itself.",
    },
    {
      question:
        "For C₂H₄(g) + H₂(g) → C₂H₆(g), using ΔH°f values of C₂H₄ = +52 kJ/mol, H₂ = 0, C₂H₆ = −84 kJ/mol, ΔH°rxn is:",
      options: ["+136 kJ", "−136 kJ", "−32 kJ", "+32 kJ"],
      correctIndex: 1,
      explanation:
        "ΔH°rxn = Σ ΔH°f(products) − Σ ΔH°f(reactants) = [(−84)] − [(+52) + 0] = −84 − 52 = −136 kJ. The reaction is exothermic.",
    },
    {
      question:
        "In a coffee-cup calorimeter, the water temperature rises after a reaction. The reaction's q is:",
      options: [
        "Positive — the reaction absorbed heat",
        "Negative — the reaction released heat",
        "Zero — energy is conserved",
        "Equal to the water's mass",
      ],
      correctIndex: 1,
      explanation:
        "The water absorbed heat (its temperature rose), so q(water) is positive. By q(reaction) = −q(water), the reaction's q is negative — it released the heat. The reaction is exothermic.",
    },
  ],
};

import type { Topic } from "./types";

export const topic: Topic = {
  slug: "gases",
  course: "gc1",
  title: "Gases",
  tagline: "Squeeze it, heat it, or add more — every gas responds the same way, because a gas is mostly empty space.",
  icon: "wind",
  accent: "amber",
  difficulty: "Intermediate",
  estMinutes: 35,
  bigIdea:
    "Gases all obey the same simple law because a gas is mostly empty space — so the identity of the molecules barely matters, only how many there are, how hot they are, and how squeezed.",
  overview:
    "Liquids and solids each have their own personality, but gases are strikingly uniform: helium, nitrogen, and carbon dioxide all respond to pressure and temperature in nearly the same way. This module builds from what pressure physically is, through the simple gas laws and the single equation that unifies them (PV = nRT), to the molecular picture (kinetic-molecular theory) that explains why the laws work at all. You'll finish by mixing gases (Dalton's law) and doing stoichiometry with gas volumes.",
  sections: [
    {
      heading: "Pressure: What a Gas Is Actually Doing to the Walls",
      intuition:
        "Blow up a balloon and press it with your thumb — it pushes back. Nothing solid is in there, so what is pushing? Trillions of gas molecules are flying around at hundreds of meters per second, and every time one slams into the rubber it gives it a tiny shove. Individually each hit is nothing, but billions of collisions every instant add up to a steady outward push. That push spread over the area it acts on is pressure. A bike pump makes this tangible: cap the outlet, push the plunger, and you can feel the trapped air shove back harder as you crowd the molecules together.",
      formal:
        "Pressure is force per unit area: P = F / A. Gas pressure arises from the collective force of countless gas-molecule collisions with the walls of the container, averaged over the wall area. Common units: 1 atm = 101.325 kPa = 760 mmHg = 760 torr = 1.01325 bar. A barometer measures atmospheric pressure by letting the atmosphere push a column of mercury up an evacuated tube; at sea level it supports about 760 mm of mercury, which is the origin of the mmHg (and equivalent torr) unit.",
      keyEquation: "P = F / A      1 atm = 760 mmHg = 760 torr = 101.325 kPa = 1.01325 bar",
      workedExample: {
        prompt:
          "A gas cylinder reads 2.50 atm. Express this pressure in (a) mmHg, (b) kPa, and (c) torr.",
        solution:
          "Set up each conversion so atm cancels and the target unit survives.\n\n(a) 2.50 atm × (760 mmHg / 1 atm) = 1900 mmHg (1.90 × 10³ mmHg).\n\n(b) 2.50 atm × (101.325 kPa / 1 atm) = 253 kPa.\n\n(c) Since 1 torr = 1 mmHg exactly, the answer is the same as (a): 1900 torr.",
      },
      checkpoint: {
        question: "A pressure of 380 mmHg is equivalent to:",
        options: ["0.50 atm", "1.0 atm", "2.0 atm", "380 atm"],
        correctIndex: 0,
        explanation:
          "1 atm = 760 mmHg, so 380 mmHg × (1 atm / 760 mmHg) = 0.50 atm. It is exactly half an atmosphere because 380 is half of 760.",
      },
    },
    {
      heading: "The Simple Gas Laws",
      intuition:
        "Each simple gas law isolates one knob while holding the others fixed. Boyle: squeeze a sealed syringe with your thumb over the tip — half the volume, double the pressure (squeeze harder, less room, harder push-back). Charles: a balloon shrinks in the freezer and puffs up in hot water — colder gas, smaller volume. Gay-Lussac: an aerosol can warns DO NOT INCINERATE because heating a fixed-volume can drives the pressure up until it bursts. The combined gas law just bookkeeps all three at once.",
      formal:
        "Boyle's law: at constant n and T, P ∝ 1/V, so P₁V₁ = P₂V₂. Charles's law: at constant n and P, V ∝ T, so V₁/T₁ = V₂/T₂. Gay-Lussac's law: at constant n and V, P ∝ T, so P₁/T₁ = P₂/T₂. These combine into the combined gas law: P₁V₁/T₁ = P₂V₂/T₂. CRITICAL: every temperature in these laws must be in kelvin (K = °C + 273.15), never Celsius — V ∝ T only holds from absolute zero, and using °C (which can be zero or negative) gives nonsense.",
      keyEquation: "P₁V₁ = P₂V₂      V₁/T₁ = V₂/T₂      P₁/T₁ = P₂/T₂      P₁V₁/T₁ = P₂V₂/T₂",
      workedExample: {
        prompt:
          "A balloon holds 2.0 L of air at 27 °C. It is cooled to −73 °C at constant pressure. What is the new volume?",
        solution:
          "This is Charles's law (P and n constant): V₁/T₁ = V₂/T₂.\n\nConvert both temperatures to kelvin — this step is non-negotiable.\nT₁ = 27 + 273 = 300 K.\nT₂ = −73 + 273 = 200 K.\n\nSolve for V₂: V₂ = V₁ × (T₂ / T₁) = 2.0 L × (200 K / 300 K).\n\nV₂ = 1.3 L. The gas was cooled, so a smaller volume makes physical sense.",
      },
      checkpoint: {
        question:
          "A gas at 1.0 atm is compressed from 6.0 L to 2.0 L at constant temperature. The new pressure is:",
        options: ["0.33 atm", "1.0 atm", "3.0 atm", "12 atm"],
        correctIndex: 2,
        explanation:
          "Boyle's law: P₁V₁ = P₂V₂. P₂ = (1.0 atm × 6.0 L) / 2.0 L = 3.0 atm. Squeezing the volume to one-third triples the pressure — pressure and volume are inversely proportional.",
      },
    },
    {
      heading: "The Ideal Gas Law: PV = nRT",
      intuition:
        "The simple laws each freeze two knobs and turn one. But why keep four separate rules when one equation can hold all the knobs at once? PV = nRT is that master equation: it ties together pressure, volume, amount of gas, and temperature in a single relationship, and every simple gas law falls out of it by holding the right things constant. The constant R is just the universal conversion factor that makes the units agree — the same number for helium, oxygen, or steam, which is exactly why gases are so uniform.",
      formal:
        "The ideal gas law is PV = nRT, where P is pressure, V is volume, n is moles of gas, T is absolute temperature (kelvin), and R is the universal gas constant. With pressure in atm and volume in liters, R = 0.0821 L·atm/mol·K. The law assumes ideal behavior — gas particles with negligible volume and no intermolecular forces — which is an excellent approximation at the low pressures and ordinary-to-high temperatures of most GC1 problems. Always match R to your units: temperature in K, and (with this R) P in atm and V in L.",
      keyEquation: "PV = nRT      R = 0.0821 L·atm/mol·K",
      workedExample: {
        prompt:
          "What volume does 0.500 mol of oxygen gas occupy at 25 °C and 1.20 atm?",
        solution:
          "Identify the unknown: V. Rearrange PV = nRT to V = nRT / P.\n\nList knowns in matching units:\nn = 0.500 mol\nT = 25 + 273 = 298 K (must be kelvin)\nP = 1.20 atm\nR = 0.0821 L·atm/mol·K\n\nSubstitute: V = (0.500 mol × 0.0821 L·atm/mol·K × 298 K) / 1.20 atm.\n\nThe units mol, atm, and K all cancel, leaving liters:\nV = 12.2 / 1.20 = 10.2 L.",
      },
      goDeeper: {
        heading: "Real gases and the van der Waals equation (above GC1)",
        body:
          "Real gases deviate from PV = nRT at high pressure (molecules are crowded close, so their own volume is no longer negligible) and at low temperature (molecules move slowly enough that weak attractions pull them together, lowering the measured pressure). The van der Waals equation patches the ideal gas law with two correction terms: (P + an²/V²)(V − nb) = nRT, where the a term accounts for intermolecular attraction and the b term for finite molecular volume. The constants a and b differ for each gas — which is precisely the place where the identity of the molecules finally does matter. This is GC2 / physical-chemistry material; for GC1, the ideal gas law is the working model.",
      },
      checkpoint: {
        question:
          "In PV = nRT, if temperature is given as 50 °C, what value of T must you use?",
        options: ["50", "−223", "323", "It does not matter"],
        correctIndex: 2,
        explanation:
          "The ideal gas law requires absolute temperature. T = 50 + 273 = 323 K. Using 50 would give an answer that is wrong by hundreds of percent.",
      },
    },
    {
      heading: "Kinetic-Molecular Theory: Why the Laws Work",
      intuition:
        "Picture a swarm of tiny superballs bouncing inside a box, never slowing down. That mental movie is kinetic-molecular theory, and it explains the laws instead of just stating them. Shrink the box (less volume) and each ball hits the walls more often — pressure rises (Boyle). Heat the gas and the balls speed up, hitting harder and more often — push the walls out to relieve it and the volume grows (Charles). Temperature, in this picture, is nothing more than how fast the balls are zipping around on average.",
      formal:
        "Kinetic-molecular theory models an ideal gas with these assumptions: (1) gas particles are in constant, random, straight-line motion; (2) the particles' own volume is negligible compared to the container — a gas is mostly empty space; (3) collisions are perfectly elastic (no net kinetic energy lost); (4) there are no attractive or repulsive forces between particles. Pressure is the result of these collisions with the walls. Crucially, the absolute temperature is directly proportional to the average kinetic energy of the particles: KE_avg = (3/2) k_B T. At the same temperature, all gases have the same average kinetic energy — so lighter molecules simply move faster than heavier ones to compensate.",
      keyEquation: "KE_avg = (3/2) k_B T      (T in kelvin)",
      goDeeper: {
        heading: "Effusion and Graham's law (above GC1)",
        body:
          "Because lighter molecules move faster at a given temperature, they escape through a tiny pinhole (effuse) more quickly. Graham's law states that the rate of effusion is inversely proportional to the square root of the molar mass: rate₁/rate₂ = √(M₂/M₁). This is why helium leaks out of a balloon faster than air, and historically how uranium isotopes were separated. GC1 needs the qualitative idea (lighter = faster); the square-root relationship is typically GC2.",
      },
      checkpoint: {
        question:
          "Two gases, helium (4 g/mol) and oxygen (32 g/mol), are at the same temperature. Which is true?",
        options: [
          "They have the same average kinetic energy; He moves faster",
          "They have the same average kinetic energy; O₂ moves faster",
          "He has more kinetic energy because it is lighter",
          "O₂ moves faster because it has more energy",
        ],
        correctIndex: 0,
        explanation:
          "Average kinetic energy depends only on absolute temperature, so both gases have the same KE_avg. Since KE = ½mv², the lighter helium atoms must move faster to have the same kinetic energy as the heavier O₂ molecules.",
      },
    },
    {
      heading: "Dalton's Law of Partial Pressures",
      intuition:
        "Because gas molecules barely notice each other (mostly empty space, no real forces), each gas in a mixture acts as if it had the container to itself and contributes its own share of the push. The total pressure is just everyone's shares added up — like a crowded room where the total noise is the sum of each conversation, each going on independent of the others. Air is the everyday example: its pressure is the nitrogen's push plus the oxygen's push plus the small contributions of everything else.",
      formal:
        "Dalton's law of partial pressures: in a mixture of non-reacting gases, the total pressure equals the sum of the partial pressures of the individual gases: P_total = P₁ + P₂ + P₃ + ⋯ = ΣP_i. Each gas's partial pressure is the pressure it would exert alone in the same volume at the same temperature. A gas's partial pressure relates to the total by its mole fraction: P_i = x_i × P_total, where the mole fraction x_i = n_i / n_total (the fraction of all the moles that are gas i).",
      keyEquation: "P_total = ΣP_i      P_i = x_i × P_total      x_i = n_i / n_total",
      workedExample: {
        prompt:
          "A 10.0 L vessel holds 2.0 mol N₂ and 3.0 mol O₂ at a total pressure of 4.0 atm. Find the partial pressure of each gas.",
        solution:
          "Total moles: n_total = 2.0 + 3.0 = 5.0 mol.\n\nMole fractions:\nx(N₂) = 2.0 / 5.0 = 0.40\nx(O₂) = 3.0 / 5.0 = 0.60\n\nApply P_i = x_i × P_total:\nP(N₂) = 0.40 × 4.0 atm = 1.6 atm\nP(O₂) = 0.60 × 4.0 atm = 2.4 atm\n\nCheck with Dalton's law: 1.6 + 2.4 = 4.0 atm, which matches the given total.",
      },
      checkpoint: {
        question:
          "A mixture is 25% argon by moles. If the total pressure is 8.0 atm, the partial pressure of argon is:",
        options: ["0.25 atm", "2.0 atm", "8.0 atm", "32 atm"],
        correctIndex: 1,
        explanation:
          "Mole fraction of argon = 0.25. P(Ar) = x(Ar) × P_total = 0.25 × 8.0 atm = 2.0 atm.",
      },
    },
    {
      heading: "Gas Stoichiometry & Molar Volume",
      intuition:
        "In the mole module you turned grams into moles to bridge a reaction. Gases hand you an even easier bridge: at a fixed temperature and pressure, equal volumes of any gas contain equal numbers of molecules (Avogadro's idea). So a volume of gas is just a mole count in disguise. At STP there is a single magic number — one mole of any ideal gas fills 22.4 L — that lets you slide between liters and moles as smoothly as you slid between grams and moles before.",
      formal:
        "STP (standard temperature and pressure) is defined here as 0 °C (273.15 K) and 1 atm. At STP, one mole of an ideal gas occupies a molar volume of 22.4 L/mol (verifiable from PV = nRT). This makes 22.4 L/mol a conversion factor between gas volume and moles at STP, slotting directly into the stoichiometry road map: volume of gas → moles → (mole ratio from the balanced equation) → moles → grams or volume of another substance. Away from STP, use PV = nRT instead of the 22.4 L/mol shortcut.",
      keyEquation: "At STP: 22.4 L = 1 mol of any ideal gas",
      workedExample: {
        prompt:
          "How many liters of O₂ at STP are needed to completely react with 8.00 g of methane? 2 CH₄ + 4 O₂ → 2 CO₂ + 4 H₂O. (Molar mass CH₄ = 16.0 g/mol.)",
        solution:
          "Step 1 — grams of CH₄ to moles:\n8.00 g CH₄ × (1 mol / 16.0 g) = 0.500 mol CH₄.\n\nStep 2 — mole ratio from the balanced equation (2 CH₄ : 4 O₂, i.e. 1 : 2):\n0.500 mol CH₄ × (4 mol O₂ / 2 mol CH₄) = 1.00 mol O₂.\n\nStep 3 — moles of O₂ to volume at STP using 22.4 L/mol:\n1.00 mol O₂ × (22.4 L / 1 mol) = 22.4 L O₂.\n\nSo 22.4 L of O₂ at STP is required.",
      },
      checkpoint: {
        question:
          "What volume does 0.250 mol of an ideal gas occupy at STP?",
        options: ["5.60 L", "11.2 L", "22.4 L", "89.6 L"],
        correctIndex: 0,
        explanation:
          "At STP the molar volume is 22.4 L/mol, so 0.250 mol × (22.4 L / 1 mol) = 5.60 L.",
      },
    },
  ],
  keyTerms: [
    { term: "Pressure", definition: "Force per unit area; for a gas, the collective result of molecular collisions with the container walls." },
    { term: "Atmosphere (atm)", definition: "A common pressure unit; 1 atm = 760 mmHg = 760 torr = 101.325 kPa = 1.01325 bar." },
    { term: "Boyle's law", definition: "At constant temperature and amount, pressure is inversely proportional to volume: P₁V₁ = P₂V₂." },
    { term: "Charles's law", definition: "At constant pressure and amount, volume is directly proportional to absolute temperature: V₁/T₁ = V₂/T₂." },
    { term: "Ideal gas law", definition: "The unified relationship PV = nRT linking pressure, volume, moles, and absolute temperature." },
    { term: "Universal gas constant (R)", definition: "The proportionality constant in PV = nRT; R = 0.0821 L·atm/mol·K." },
    { term: "Kinetic-molecular theory", definition: "The model of a gas as many tiny particles in constant random motion, explaining pressure and temperature." },
    { term: "Partial pressure", definition: "The pressure one gas in a mixture would exert alone; partial pressures sum to the total (Dalton's law)." },
  ],
  quiz: [
    {
      question: "Gas pressure on a container wall is physically caused by:",
      options: [
        "The weight of the gas resting on the bottom",
        "Molecules colliding with the wall",
        "Attractive forces pulling the wall inward",
        "The gas chemically bonding to the wall",
      ],
      correctIndex: 1,
      explanation:
        "Pressure is the averaged force of countless molecular collisions with the walls per unit area — not weight, attraction, or bonding.",
    },
    {
      question: "Convert 1520 torr to atmospheres.",
      options: ["0.50 atm", "1.0 atm", "2.0 atm", "1520 atm"],
      correctIndex: 2,
      explanation:
        "1 atm = 760 torr, so 1520 torr × (1 atm / 760 torr) = 2.0 atm.",
    },
    {
      question:
        "A gas at constant pressure is heated from 200 K to 400 K. Its volume:",
      options: [
        "Halves",
        "Stays the same",
        "Doubles",
        "Quadruples",
      ],
      correctIndex: 2,
      explanation:
        "Charles's law: V ∝ T in kelvin. Doubling the absolute temperature (200 K → 400 K) doubles the volume.",
    },
    {
      question:
        "Why must temperature be in kelvin for the gas laws?",
      options: [
        "Kelvin gives smaller numbers",
        "Volume and pressure are proportional to temperature only on an absolute scale starting at zero",
        "Celsius cannot be negative",
        "It is only a convention with no physical reason",
      ],
      correctIndex: 1,
      explanation:
        "The proportionalities (V ∝ T, P ∝ T) hold from absolute zero. The Celsius zero is arbitrary and can go negative, which would give physically impossible negative or zero volumes.",
    },
    {
      question:
        "Using PV = nRT, find the pressure of 1.00 mol of gas in a 22.4 L container at 273 K. (R = 0.0821 L·atm/mol·K.)",
      options: ["0.50 atm", "1.00 atm", "2.00 atm", "22.4 atm"],
      correctIndex: 1,
      explanation:
        "P = nRT/V = (1.00 × 0.0821 × 273) / 22.4 ≈ 1.00 atm — these are exactly STP conditions, confirming the 22.4 L/mol molar volume.",
    },
    {
      question:
        "According to kinetic-molecular theory, the absolute temperature of a gas is a measure of:",
      options: [
        "The total number of molecules",
        "The average kinetic energy of the molecules",
        "The volume of the container",
        "The strength of forces between molecules",
      ],
      correctIndex: 1,
      explanation:
        "Absolute temperature is directly proportional to the average kinetic energy of the gas particles (KE_avg = (3/2)k_B T).",
    },
    {
      question:
        "A flask contains He at 0.30 atm and Ne at 0.50 atm. The total pressure is:",
      options: ["0.20 atm", "0.40 atm", "0.80 atm", "1.5 atm"],
      correctIndex: 2,
      explanation:
        "Dalton's law: P_total = ΣP_i = 0.30 + 0.50 = 0.80 atm. Each gas contributes its partial pressure independently.",
    },
    {
      question:
        "How many moles of N₂ gas are in 44.8 L at STP?",
      options: ["0.500 mol", "1.00 mol", "2.00 mol", "22.4 mol"],
      correctIndex: 2,
      explanation:
        "At STP the molar volume is 22.4 L/mol: 44.8 L × (1 mol / 22.4 L) = 2.00 mol.",
    },
  ],
};

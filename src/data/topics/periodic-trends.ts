import type { Topic } from "./types";

export const topic: Topic = {
  slug: "periodic-trends",
  course: "gc1",
  title: "Periodic Trends",
  tagline:
    "The periodic table is not a list to memorize — it is a map of patterns you can predict.",
  icon: "scale",
  accent: "amber",
  difficulty: "Beginner",
  estMinutes: 30,
  bigIdea:
    "Nearly every periodic trend follows from two things: effective nuclear charge rising across a period, and distance plus shielding rising down a group — so learn the tug-of-war and you can predict, not memorize.",
  overview:
    "The periodic table is arranged so that properties repeat in regular, predictable ways. This module builds those patterns from one underlying picture — a tug-of-war between the nucleus pulling electrons in and distance/shielding pushing them out. From that single idea you'll derive atomic size, ionization energy, electron affinity, and electronegativity, and then use electronegativity to set up the next module on chemical bonding.",
  sections: [
    {
      heading: "The Two Forces Behind Every Trend",
      intuition:
        "Picture a game of tug-of-war over each outer electron. On one side, the positively charged nucleus pulls the electron inward. On the other side, two things weaken that pull: distance (an electron far from the nucleus feels less grip, just as a magnet feels weak across the room) and shielding (inner electrons sit between the nucleus and the outer electron, partly blocking the pull, like teammates standing in front of you and absorbing some of the rope's tension). Almost every trend in this module is just: which side of that tug-of-war won?",
      formal:
        "Effective nuclear charge (Zₑff) is the net positive pull the nucleus exerts on a valence electron after inner electrons shield part of the full nuclear charge. Moving left to right across a period, protons are added but the new electrons enter the same shell and shield each other poorly, so Zₑff rises sharply and outer electrons are held more tightly. Moving down a group, each step adds a new, larger outer shell: valence electrons sit at a higher principal quantum number (n), farther from the nucleus and screened by more filled inner shells, so the effective pull they feel weakens. Hold these two statements in mind — Zₑff up across a period, distance + shielding up down a group — and the rest of this module follows.",
      keyEquation: "Zₑff ≈ Z − S   (Z = protons, S = shielding by inner electrons)",
      checkpoint: {
        question:
          "Moving left to right across a period, why does effective nuclear charge increase?",
        options: [
          "Electrons are added to new, larger shells",
          "Protons are added but the new electrons share the same shell and shield poorly",
          "Inner electrons are removed",
          "The atom gains neutrons",
        ],
        correctIndex: 1,
        explanation:
          "Across a period the nucleus gains protons while the added electrons fill the same outer shell. Same-shell electrons shield one another weakly, so the valence electrons feel a steadily stronger net pull — Zₑff climbs.",
      },
    },
    {
      heading: "Atomic Radius",
      intuition:
        "Think of the electron cloud as a balloon and Zₑff as how hard you squeeze it. Across a period you keep squeezing harder (Zₑff rises) without adding a new layer, so the balloon shrinks — atoms get smaller left to right, which feels backwards since you're adding particles. Down a group you wrap a whole new, bigger layer around the balloon each time, so it grows. Ions are the same balloon with air added or removed: take electrons away and it deflates (cations are smaller); add electrons and it puffs out (anions are larger).",
      formal:
        "Atomic radius is a measure of atomic size — roughly the distance from the nucleus to the outermost electrons. Across a period it decreases: added electrons enter the same shell while Zₑff keeps rising, so the stronger pull contracts the electron cloud. Down a group it increases: each step adds a new shell at higher n, farther out and shielded by the filled inner shells. For ions: a cation is smaller than its parent atom (losing electrons cuts electron–electron repulsion and often empties the entire outer shell), while an anion is larger than its parent atom (added electrons increase repulsion and expand the cloud).",
      workedExample: {
        prompt:
          "Rank these by increasing atomic/ionic radius and justify each comparison: Cl, Na, Na⁺, Cl⁻.",
        solution:
          "Compare the two neutral atoms first. Na and Cl are both in period 3, but Cl is farther right, so it has the higher Zₑff and the smaller atom: Cl < Na.\n\nNow each ion versus its parent. Na⁺ loses its lone 3s electron, emptying the whole n = 3 shell, so Na⁺ is much smaller than Na. Cl⁻ gains an electron, raising repulsion and expanding the cloud, so Cl⁻ is larger than Cl.\n\nPutting it together: Na⁺ (smallest) < Cl < Na < Cl⁻ (largest).",
      },
      checkpoint: {
        question: "Which is smaller, a sodium atom (Na) or a sodium ion (Na⁺)?",
        options: [
          "Na⁺, because removing its outer electron empties an entire shell",
          "Na, because ions are always larger",
          "They are the same size — only charge changed",
          "Na⁺, because it gained a proton",
        ],
        correctIndex: 0,
        explanation:
          "Removing Na's single 3s valence electron leaves the smaller neon-like core with no electrons in the n = 3 shell at all, so the cation is markedly smaller than the neutral atom.",
      },
    },
    {
      heading: "Ionization Energy",
      intuition:
        "Ionization energy is just the 'price' to kidnap an atom's most loosely held electron. The more tightly the nucleus grips that electron, the higher the price. So anything that raises Zₑff (going right across a period) makes electrons more expensive to remove, and anything that loosens the grip — more distance and shielding (going down a group) — makes them cheaper. Noble gases have the highest prices in their rows because their full valence shells are extremely content and don't want to give anything up.",
      formal:
        "Ionization energy (IE) is the energy required to remove the most loosely held electron from a gaseous atom: X(g) + energy → X⁺(g) + e⁻. It increases across a period because rising Zₑff binds valence electrons more tightly, and decreases down a group because valence electrons are farther from the nucleus and better shielded. Noble gases sit at the peaks of IE within their periods because of their especially stable full valence shells. (Small zigzags occur — for example, group 13 dips below group 2, and group 16 dips below group 15 — but the broad period and group trends hold.)",
      keyEquation: "X(g) + energy → X⁺(g) + e⁻",
      goDeeper: {
        heading: "Successive ionization energies as direct evidence of shells",
        body:
          "You can ionize an atom more than once, and each successive IE is always larger than the last, because you are pulling an electron away from an ever more positive ion. But the increase is not smooth: there is a huge jump the moment you break into a noble-gas-like inner core. Magnesium is the classic case — IE₁ = 738 kJ/mol and IE₂ = 1,451 kJ/mol (removing the two 3s valence electrons), but IE₃ leaps to 7,733 kJ/mol because the third electron must come from the stable neon-like core. The position of that jump tells you exactly how many valence electrons the atom had — which is powerful experimental support for the shell model itself, and for why Mg forms Mg²⁺ rather than Mg³⁺.",
      },
      checkpoint: {
        question:
          "Which element has the higher first ionization energy, sodium (Na) or chlorine (Cl)?",
        options: [
          "Na, because it has fewer electrons",
          "Cl, because its higher Zₑff holds its valence electrons more tightly",
          "They are equal — both are in period 3",
          "Na, because it is a metal",
        ],
        correctIndex: 1,
        explanation:
          "Cl is farther right in period 3, so it has a much higher effective nuclear charge. Its valence electrons are gripped harder and cost more energy to remove, giving Cl the higher first ionization energy.",
      },
    },
    {
      heading: "Electron Affinity",
      intuition:
        "If ionization energy is the price to take an electron away, electron affinity is how happy an atom is to accept a new one. An atom that's one electron short of a full, stable shell — like a halogen — grabs an incoming electron eagerly and releases a lot of energy doing it (a strongly negative electron affinity). An atom whose shells are already comfortable has little interest. Loosely: the same higher-Zₑff pull that makes electrons hard to remove also makes new electrons more welcome — across a period, atoms generally get hungrier for an electron.",
      formal:
        "Electron affinity is the energy change when a neutral gaseous atom gains an electron: X(g) + e⁻ → X⁻(g). A large release of energy (a more negative value) means the atom strongly favors gaining an electron. The general trend is that electron affinity becomes more negative (more favorable) across a period as Zₑff rises, and less favorable down a group as the incoming electron lands farther from the nucleus. Halogens have the most negative electron affinities because one added electron completes a noble-gas configuration.",
      goDeeper: {
        heading: "Why noble gases and half-filled shells break the trend",
        body:
          "Electron affinity is the bumpiest of the four trends because the destination configuration matters. Noble gases have essentially zero (even slightly unfavorable) electron affinity: their shells are already full, so an extra electron would have to start a new, higher shell — strongly resisted. Group 2 metals (full ns² subshell) and group 15 elements like nitrogen (stable half-filled np³ subshell) also show unexpectedly low electron affinities, because adding an electron would disrupt an already-favorable arrangement. These aren't trend violations so much as a reminder that electron affinity rewards reaching a stable configuration, not just a high Zₑff.",
      },
      checkpoint: {
        question:
          "Why does chlorine have one of the most negative electron affinities of all elements?",
        options: [
          "It is a metal that loses electrons easily",
          "Gaining one electron gives it a stable, full argon-like configuration",
          "It already has a full valence shell",
          "It has a very large atomic radius",
        ],
        correctIndex: 1,
        explanation:
          "Chlorine is one electron short of argon's full shell. Accepting an electron releases a large amount of energy (≈ −349 kJ/mol) and yields the very stable Cl⁻ ion, which is why chlorine forms Cl⁻ so readily.",
      },
    },
    {
      heading: "Electronegativity (and the Bridge to Bonding)",
      intuition:
        "Ionization energy and electron affinity describe a lone atom. Electronegativity describes an atom inside a bond: when two atoms share electrons, how hard does each one tug the shared pair toward itself? Picture two kids holding one rope — the stronger puller drags the rope to their side. The atom with higher Zₑff and a shorter reach (top-right of the table, fluorine being the champion) wins more of the tug, so the shared electrons spend more time near it.",
      formal:
        "Electronegativity is the relative ability of a bonded atom to attract the shared electrons in a covalent bond. On the Pauling scale, fluorine is the most electronegative element at 3.98. It increases across a period and decreases down a group for the same Zₑff-and-distance reasons as the other trends. The difference in electronegativity between two bonded atoms (ΔEN) predicts bond character: ΔEN ≈ 0 gives a nonpolar covalent bond (electrons shared evenly); a small-to-moderate ΔEN gives a polar covalent bond (electrons shared unequally, creating partial charges δ+ and δ−); and a very large ΔEN (roughly > 1.7 on the Pauling scale) gives an essentially ionic bond (one atom effectively takes the electrons). This is the exact idea the next module, Chemical Bonding, builds on: ΔEN is the dial that turns a bond from nonpolar to polar to ionic.",
      keyEquation:
        "ΔEN ≈ 0 → nonpolar covalent;  moderate ΔEN → polar covalent;  ΔEN > ~1.7 → ionic",
      workedExample: {
        prompt:
          "Using approximate Pauling values H = 2.20, F = 3.98, Cl = 3.16, classify the bonds in F₂, HCl, and HF as nonpolar covalent, polar covalent, or ionic.",
        solution:
          "F₂: both atoms are fluorine, so ΔEN = 3.98 − 3.98 = 0. Equal pull → nonpolar covalent.\n\nHCl: ΔEN = 3.16 − 2.20 = 0.96. This is a moderate difference, well below ~1.7 → polar covalent, with chlorine carrying the δ− end.\n\nHF: ΔEN = 3.98 − 2.20 = 1.78. This is large (right around the ionic threshold) → a strongly polar covalent bond, with the shared electrons drawn heavily toward fluorine (δ−).\n\nTrend check: as ΔEN grows from 0 to ~1.8, the bond moves from nonpolar to increasingly polar — exactly the spectrum the bonding module formalizes.",
      },
      checkpoint: {
        question:
          "A bond between two atoms with a very large electronegativity difference (ΔEN well above 1.7) is best described as:",
        options: [
          "Nonpolar covalent",
          "Polar covalent",
          "Essentially ionic",
          "A metallic bond",
        ],
        correctIndex: 2,
        explanation:
          "When one atom pulls the shared electrons far more strongly, the electrons are effectively transferred rather than shared, producing oppositely charged ions — an essentially ionic bond. This ΔEN dial is the foundation of the next module.",
      },
    },
  ],
  keyTerms: [
    {
      term: "Effective nuclear charge (Zₑff)",
      definition:
        "The net positive pull a valence electron feels from the nucleus after inner electrons shield part of the full nuclear charge.",
    },
    {
      term: "Shielding",
      definition:
        "The reduction in nuclear attraction felt by outer electrons because inner-shell electrons partly block the nucleus's pull.",
    },
    {
      term: "Atomic radius",
      definition:
        "A measure of atomic size; decreases across a period as Zₑff rises and increases down a group as shells are added.",
    },
    {
      term: "Ionization energy",
      definition:
        "The energy required to remove the most loosely held electron from a gaseous atom.",
    },
    {
      term: "Electron affinity",
      definition:
        "The energy change when a neutral gaseous atom gains an electron; a more negative value means gaining the electron is more favorable.",
    },
    {
      term: "Electronegativity",
      definition:
        "The relative ability of a bonded atom to attract the shared electrons in a covalent bond (Pauling scale, F = 3.98 max).",
    },
    {
      term: "ΔEN (electronegativity difference)",
      definition:
        "The difference in electronegativity between two bonded atoms; predicts whether a bond is nonpolar covalent, polar covalent, or ionic.",
    },
    {
      term: "Period vs. group",
      definition:
        "A period is a horizontal row (Zₑff rises across it); a group is a vertical column (distance and shielding rise down it).",
    },
  ],
  quiz: [
    {
      question:
        "Which single statement best lets you predict most periodic trends without memorizing them?",
      options: [
        "Atoms always get bigger with more protons",
        "Zₑff rises across a period; distance and shielding rise down a group",
        "Properties repeat exactly every eight elements",
        "Noble gases are unreactive",
      ],
      correctIndex: 1,
      explanation:
        "The whole module reduces to this tug-of-war: a stronger net nuclear pull across a period, and a weaker effective pull down a group. Every other trend is a consequence of these two facts.",
    },
    {
      question: "Atomic radius generally decreases across a period because:",
      options: [
        "Electrons are removed",
        "A new shell is added each step",
        "Rising Zₑff contracts the electron cloud while electrons stay in the same shell",
        "The nucleus loses protons",
      ],
      correctIndex: 2,
      explanation:
        "Across a period the added electrons fill the same shell while the nucleus gains protons, so the stronger net pull (higher Zₑff) shrinks the electron cloud even though particles are being added.",
    },
    {
      question: "Which species is the largest?",
      options: ["Cl", "Cl⁻", "Na", "Na⁺"],
      correctIndex: 1,
      explanation:
        "Adding an electron to Cl increases electron–electron repulsion and expands the cloud, so Cl⁻ is larger than Cl, which is larger than the higher-Zₑff Na, which is far larger than Na⁺.",
    },
    {
      question:
        "Down a group, ionization energy decreases primarily because:",
      options: [
        "Valence electrons are farther from the nucleus and better shielded",
        "Atoms have fewer protons",
        "Effective nuclear charge increases sharply",
        "Electrons are added to the same shell",
      ],
      correctIndex: 0,
      explanation:
        "Each step down a group places valence electrons in a higher shell, farther out and screened by more inner electrons, so the nucleus holds them less tightly and they cost less energy to remove.",
    },
    {
      question:
        "Magnesium's third ionization energy is enormously larger than its first two. This is evidence that:",
      options: [
        "Magnesium has three valence electrons",
        "The third electron is pulled from a stable inner core, so Mg has two valence electrons",
        "Ionization energy decreases with charge",
        "Magnesium is a noble gas",
      ],
      correctIndex: 1,
      explanation:
        "The huge IE₃ jump shows the third electron comes from the stable neon-like core, meaning Mg has exactly two valence electrons — which is why it forms Mg²⁺, and direct support for the shell model.",
    },
    {
      question:
        "Why do noble gases have essentially zero (or unfavorable) electron affinity?",
      options: [
        "They have very high Zₑff",
        "Their shells are already full, so an added electron must start a new higher shell",
        "They are the largest atoms",
        "They readily form anions",
      ],
      correctIndex: 1,
      explanation:
        "A noble gas already has a full valence shell. An extra electron would have to occupy a new, higher-energy shell far from the nucleus, which is strongly resisted, so little or no energy is released.",
    },
    {
      question:
        "Electronegativity differs from ionization energy and electron affinity mainly because it:",
      options: [
        "Applies to an atom within a bond rather than an isolated atom",
        "Only applies to metals",
        "Decreases across a period",
        "Is measured in kJ/mol",
      ],
      correctIndex: 0,
      explanation:
        "Ionization energy and electron affinity describe isolated gaseous atoms; electronegativity describes how strongly a bonded atom tugs the shared electrons within a molecule.",
    },
    {
      question:
        "Using H = 2.20 and F = 3.98, the H–F bond (ΔEN ≈ 1.78) is best described as:",
      options: [
        "Nonpolar covalent",
        "A strongly polar covalent bond, electrons drawn toward F",
        "Purely ionic with no sharing at all",
        "A metallic bond",
      ],
      correctIndex: 1,
      explanation:
        "ΔEN ≈ 1.78 is large but near the ionic threshold (~1.7), so H–F is a strongly polar covalent bond with the shared electrons pulled heavily toward fluorine (δ−) — the exact ΔEN reasoning the bonding module builds on.",
    },
  ],
};

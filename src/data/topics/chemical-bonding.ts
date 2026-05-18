import type { Topic } from "./types";

export const topic: Topic = {
  slug: "chemical-bonding",
  course: "gc1",
  title: "Chemical Bonding",
  tagline: "Atoms don't bond to be social — they bond because the result is lower in energy.",
  icon: "molecule",
  accent: "emerald",
  difficulty: "Intermediate",
  estMinutes: 35,
  bigIdea:
    "Atoms bond to reach a lower-energy, noble-gas-like electron arrangement, and the electronegativity difference decides whether electrons are transferred (ionic) or shared (covalent).",
  overview:
    "Bonding is where chemistry stops being a list of elements and starts explaining the world: why table salt is a hard, brittle crystal, why copper conducts electricity, and why a water molecule clings to its neighbors. This module covers the three strong bonds — ionic, metallic, and covalent — the octet rule that motivates all of them, bond polarity and how it traces back to periodic trends, and a step-by-step method for drawing Lewis structures. We deliberately stop at the bonds themselves; turning those bonds into 3-D molecules is the next module's job.",
  sections: [
    {
      heading: "Why Atoms Bond",
      intuition:
        "A ball rolls downhill, not uphill — it settles wherever its energy is lowest. Atoms do the same thing with electrons. A lone sodium atom and a lone chlorine atom are like a ball perched on a slope: rearranging their electrons lets the whole system roll down to a lower, more stable energy. Bonding isn't atoms 'wanting' company; it's the universe doing what it always does — finding the lowest-energy arrangement. The everyday rule of thumb is that atoms reshuffle electrons until each one is surrounded by a full, stable set — eight valence electrons, the same count the unreactive noble gases already have.",
      formal:
        "A chemical bond forms when a rearrangement of electrons lowers the total potential energy of a system of atoms below that of the separated atoms. The interaction is electrostatic: attractions between positively charged nuclei and negatively charged electrons must outweigh nucleus-nucleus and electron-electron repulsions for a net stabilization (a negative bond energy). The octet rule is the working heuristic: many main-group atoms gain, lose, or share electrons to achieve eight valence electrons, isoelectronic with the nearest noble gas (hydrogen and helium aim for two — a duet). Which of the three strong bond types forms — ionic, metallic, or covalent — is governed largely by the electronegativity difference (ΔEN) between the atoms.",
      checkpoint: {
        question: "The fundamental reason two atoms form a bond is that the bonded arrangement has:",
        options: [
          "More electrons than the separated atoms",
          "Lower total energy than the separated atoms",
          "A larger total volume",
          "Equal numbers of protons and neutrons",
        ],
        correctIndex: 1,
        explanation:
          "A bond forms only if the combined system is lower in energy than the free atoms — the same 'roll downhill' principle behind every spontaneous change. The octet rule is just a convenient way to predict when that energy drop happens; it isn't the cause itself.",
      },
    },
    {
      heading: "Ionic and Metallic Bonding",
      intuition:
        "Some sharing arrangements aren't really sharing — one partner just takes. When a metal meets a nonmetal with a very different pull on electrons, the metal hands an electron over completely. Now you have a positive ion and a negative ion, and opposite charges attract — like a room full of tiny magnets snapping into a rigid, repeating grid. That grid (a crystal lattice) is why salt is hard but shatters cleanly when you hit it: shove the layers and like charges suddenly line up and repel, splitting the crystal. Metals play a different game entirely. Picture the metal atoms' outer electrons pooled into a shared 'sea' that the positive cores sit in like ice cubes in punch. The electrons are free to flow — which is exactly why metals conduct electricity and can be hammered into sheets without breaking.",
      formal:
        "An ionic bond is the electrostatic attraction between oppositely charged ions produced by electron transfer, occurring when ΔEN is large (typically a metal + a nonmetal). The ions assemble into a 3-D crystal lattice that maximizes attractions and minimizes repulsions. This lattice explains the characteristic properties of ionic compounds: high melting points (many strong attractions must be broken), brittleness (displacing a layer aligns like charges, causing fracture), and electrical conductivity only when molten or dissolved (ions must be mobile to carry charge). Metallic bonding is described by the electron-sea model: metal atoms release valence electrons into a delocalized 'sea' shared across a lattice of cations. Mobile electrons account for high electrical and thermal conductivity; the non-directional bonding lets cation layers slide past one another without rupturing the bond, giving malleability and ductility; and interaction of the free electrons with light produces metallic luster.",
      workedExample: {
        prompt:
          "Use electron transfer to explain the formula of the ionic compound formed between magnesium and chlorine, and predict two physical properties.",
        solution:
          "Mg is a Group 2 metal with 2 valence electrons; Cl is a Group 17 nonmetal with 7 valence electrons. ΔEN is large, so expect electron transfer (ionic).\n\nMg loses both valence electrons to reach a noble-gas configuration, becoming Mg²⁺. Each Cl can accept only one electron to complete its octet, becoming Cl⁻.\n\nTo balance charge, one Mg²⁺ needs two Cl⁻. The formula is MgCl₂.\n\nProperties predicted from the lattice: a high melting point (a network of strong ionic attractions) and electrical conductivity only when molten or dissolved (the ions are locked in place in the solid).",
      },
      checkpoint: {
        question: "Why does solid copper conduct electricity while solid sodium chloride does not?",
        options: [
          "Copper has more protons than NaCl",
          "Copper's delocalized 'sea' electrons are free to move; NaCl's ions are locked in a lattice",
          "NaCl has no electrons available for bonding",
          "Copper is a nonmetal and NaCl is a metal",
        ],
        correctIndex: 1,
        explanation:
          "Metallic bonding gives copper a sea of mobile, delocalized electrons that carry current even in the solid. In solid NaCl the charge carriers (ions) are fixed in the lattice, so it conducts only once melted or dissolved and the ions can move.",
      },
    },
    {
      heading: "Covalent Bonds and Bond Polarity",
      intuition:
        "When two atoms pull on electrons with similar strength, neither can win the tug-of-war, so they compromise and share. That shared pair of electrons, sitting between two nuclei and attracted to both, is a covalent bond — like two kids gripping the same rope, held together by the rope itself. They can share one rope (single bond), two (double bond), or three (triple bond); more ropes mean a tighter, harder-to-pull-apart grip. But 'sharing' isn't always fair. If one atom pulls harder on the electrons (it's more electronegative), the shared pair drifts toward it, leaving that atom slightly negative (δ−) and its partner slightly positive (δ+) — a polar covalent bond. How hard an atom pulls is just its electronegativity, which you already know rises across a period and falls down a group on the periodic table.",
      formal:
        "A covalent bond is a shared pair of electrons that is simultaneously attracted to the nuclei of both bonded atoms, typical of nonmetal-nonmetal pairs. Atoms may share one pair (single bond, bond order 1), two pairs (double bond, bond order 2), or three pairs (triple bond, bond order 3). The character of the bond depends on ΔEN: when ΔEN is roughly zero the electrons are shared equally and the bond is nonpolar covalent; when ΔEN is moderate the more electronegative atom carries a partial negative charge (δ−) and the other a partial positive charge (δ+), giving a polar covalent bond with a bond dipole. Electronegativity follows periodic trends — increasing left-to-right across a period (greater nuclear charge) and decreasing down a group (greater distance and shielding) — so ΔEN, and therefore bond character, is predictable directly from an element's position. As ΔEN grows, bonding passes smoothly from nonpolar covalent to polar covalent to ionic; the categories are regions of a continuum, not sharp boxes.",
      keyEquation: "ΔEN = | EN(A) − EN(B) |   →   ≈0 nonpolar covalent · intermediate polar covalent · large ionic",
      workedExample: {
        prompt:
          "Using electronegativities (H = 2.1, Cl = 3.0, Cl = 3.0), classify the bonds in Cl₂ and HCl and identify any partial charges.",
        solution:
          "Cl₂: both atoms are chlorine, so ΔEN = |3.0 − 3.0| = 0. The electrons are shared equally → nonpolar covalent bond, no partial charges.\n\nHCl: ΔEN = |3.0 − 2.1| = 0.9. This is moderate — large enough to be polar but not large enough to transfer an electron → polar covalent bond.\n\nChlorine is the more electronegative atom, so it pulls the shared pair toward itself: Cl carries δ− and H carries δ+. We write it as δ+H–Clδ−.",
      },
      checkpoint: {
        question: "Which bond is the most polar?",
        options: [
          "C–C (ΔEN = 0)",
          "C–H (ΔEN ≈ 0.4)",
          "O–H (ΔEN ≈ 1.4)",
          "Br–Br (ΔEN = 0)",
        ],
        correctIndex: 2,
        explanation:
          "Bond polarity grows with ΔEN. O–H has the largest electronegativity difference of the four, so its shared electrons are pulled most strongly toward oxygen, giving the biggest δ−/δ+ separation. The two zero-ΔEN bonds are nonpolar.",
      },
    },
    {
      heading: "Drawing Lewis Structures",
      intuition:
        "A Lewis structure is a bookkeeping sketch that tracks every valence electron in a molecule — bonds drawn as lines, leftover pairs drawn as dots. Think of it like seating a fixed number of guests (electrons) at a table: you have an exact headcount, every atom wants a full table of eight (hydrogen is happy with two), and your job is to seat everyone with no one left standing. The procedure is mechanical once you trust the steps: count the electrons, pick a center, connect with single bonds, then hand out what's left until every atom's octet is satisfied — upgrading to double or triple bonds only if you run short.",
      formal:
        "A Lewis structure depicts the valence-electron arrangement of a molecule or ion, using a line for each bonding pair and a pair of dots for each nonbonding (lone) pair. Standard procedure: (1) Sum the valence electrons from all atoms, adding one per unit of negative charge and subtracting one per unit of positive charge for ions. (2) Choose the least electronegative atom (never hydrogen) as the central atom and arrange terminal atoms around it. (3) Place one single bond (one shared pair) between the central atom and each terminal atom. (4) Distribute the remaining electrons as lone pairs, completing the octets of terminal atoms first, then the central atom (hydrogen takes only two). (5) If the central atom lacks an octet, convert lone pairs from adjacent atoms into double or triple bonds until it is satisfied. The total electrons placed must exactly equal the count from step 1.",
      workedExample: {
        prompt: "Draw the Lewis structure of carbon dioxide, CO₂.",
        solution:
          "Step 1 — Count valence electrons: C has 4, each O has 6. Total = 4 + 2(6) = 16 electrons (8 pairs).\n\nStep 2 — Central atom: carbon is less electronegative than oxygen, so C is central, with the two O atoms on either side: O C O.\n\nStep 3 — Single bonds: place one bond from C to each O. That uses 2 pairs (4 electrons); 12 electrons remain.\n\nStep 4 — Complete terminal octets: give each O three lone pairs. That places the remaining 12 electrons, but carbon now has only 4 electrons around it — no octet.\n\nStep 5 — Make multiple bonds: convert one lone pair from each oxygen into a second C–O bond. Carbon now shares 8 electrons; each oxygen still has 8 (two lone pairs + a double bond).\n\nFinal structure: O=C=O, with two lone pairs on each oxygen. All 16 electrons are accounted for and every atom has an octet.",
      },
      goDeeper: {
        heading: "Resonance: when one drawing isn't enough",
        body:
          "Some species cannot be described by a single Lewis structure. The ozone molecule (O₃) and the carbonate ion (CO₃²⁻) can each be drawn several equally valid ways that differ only in where the double bond sits. Reality is none of these drawings and all of them at once: the true structure is a resonance hybrid, a single averaged structure in which the bonding electrons are delocalized over several atoms. The experimental signature is that the bonds are all identical and intermediate in length and strength — for carbonate, all three C–O bonds are the same, between a single and a double bond, even though any one Lewis structure shows one double and two single bonds. The double-headed arrow (↔) between contributing structures denotes resonance; it does not mean the molecule flickers back and forth.",
      },
      checkpoint: {
        question: "In drawing a Lewis structure, when do you introduce a double or triple bond?",
        options: [
          "Always, for every bond in the molecule",
          "Only when the central atom would otherwise lack a full octet",
          "Whenever the molecule contains oxygen",
          "Before placing any single bonds",
        ],
        correctIndex: 1,
        explanation:
          "Multiple bonds are a repair step. You first use single bonds and distribute lone pairs; only if the central atom still lacks an octet do you convert neighboring lone pairs into double or triple bonds to satisfy it without adding electrons.",
      },
    },
    {
      heading: "Bond Order, Length, and Strength",
      intuition:
        "More shared ropes pull two atoms closer and make them harder to separate. A single bond is one rope: relatively long and relatively easy to break. A triple bond is three ropes between the same two atoms: short and extremely tough — which is exactly why the triple-bonded nitrogen in air (N≡N) is so unreactive that it takes enormous energy to split. The pattern is simple: as bond order goes up, bonds get shorter and stronger.",
      formal:
        "Bond order is the number of shared electron pairs between two atoms (1 = single, 2 = double, 3 = triple). For a given pair of elements, increasing bond order increases the electron density between the nuclei, which shortens the bond length and raises the bond dissociation energy (the energy required to break the bond). Comparing carbon-carbon bonds: C–C (order 1) is the longest and weakest, C=C (order 2) is shorter and stronger, and C≡C (order 3) is the shortest and strongest. Bond length and bond strength are therefore inversely related, and both are predictable from bond order — a relationship visible directly in a completed Lewis structure.",
      checkpoint: {
        question: "Compared with a carbon-carbon single bond, a carbon-carbon triple bond is:",
        options: [
          "Longer and weaker",
          "Shorter and stronger",
          "The same length but weaker",
          "Longer and stronger",
        ],
        correctIndex: 1,
        explanation:
          "Higher bond order means more shared electron pairs and greater electron density between the nuclei, which pulls the atoms closer (shorter) and requires more energy to break (stronger). So C≡C is both shorter and stronger than C–C.",
      },
    },
  ],
  keyTerms: [
    { term: "Chemical bond", definition: "An electrostatic interaction that holds atoms together because the bonded arrangement is lower in energy than the separate atoms." },
    { term: "Octet rule", definition: "The tendency of many main-group atoms to gain, lose, or share electrons until surrounded by eight valence electrons (a noble-gas configuration)." },
    { term: "Ionic bond", definition: "The electrostatic attraction between oppositely charged ions formed by electron transfer, typically between a metal and a nonmetal." },
    { term: "Metallic bond", definition: "Bonding modeled as positive metal ions immersed in a shared 'sea' of delocalized valence electrons." },
    { term: "Covalent bond", definition: "A pair of electrons shared between two atoms and attracted to both nuclei." },
    { term: "Electronegativity", definition: "A measure of how strongly an atom attracts the shared electrons in a bond; it rises across a period and falls down a group." },
    { term: "Polar covalent bond", definition: "A covalent bond with unequally shared electrons, giving partial charges (δ+ and δ−) because of an electronegativity difference." },
    { term: "Lewis structure", definition: "A diagram showing valence electrons as bonding lines and lone-pair dots, used to map electron arrangement in a molecule or ion." },
  ],
  quiz: [
    {
      question: "An atom forms a chemical bond primarily because doing so:",
      options: [
        "Increases the number of its protons",
        "Lowers the total energy of the system",
        "Makes the atom physically larger",
        "Removes all of its electrons",
      ],
      correctIndex: 1,
      explanation:
        "Bonding is favorable only when the bonded system sits at lower energy than the free atoms — the universal 'roll downhill' tendency. The octet rule is a predictive shortcut for when that energy drop occurs, not the underlying cause.",
    },
    {
      question: "Which pair of elements is most likely to form an ionic bond?",
      options: ["N and O", "K and Br", "C and H", "Cl and Cl"],
      correctIndex: 1,
      explanation:
        "Ionic bonding requires a large electronegativity difference, characteristic of a metal paired with a nonmetal. Potassium (a reactive metal) and bromine (a nonmetal) have a large ΔEN; the other pairs are nonmetal-nonmetal and bond covalently.",
    },
    {
      question: "The malleability of metals is best explained by:",
      options: [
        "Strong directional covalent bonds locking atoms in place",
        "Oppositely charged ions in a rigid lattice",
        "Cation layers sliding past one another within a sea of delocalized electrons",
        "Hydrogen bonding between metal atoms",
      ],
      correctIndex: 2,
      explanation:
        "In the electron-sea model the bonding is non-directional, so layers of metal cations can shift past each other without breaking bonds — the metal deforms instead of shattering. Ionic solids, by contrast, fracture because shifting a layer aligns like charges.",
    },
    {
      question: "A bond between two atoms with an electronegativity difference of zero is:",
      options: [
        "Ionic",
        "Polar covalent",
        "Nonpolar covalent",
        "Metallic",
      ],
      correctIndex: 2,
      explanation:
        "Equal electronegativities mean the shared electrons are pulled equally by both atoms, so there are no partial charges — a nonpolar covalent bond, as in Cl₂ or N₂.",
    },
    {
      question: "In the polar bond of H–F, fluorine carries a partial negative charge because it:",
      options: [
        "Has more neutrons than hydrogen",
        "Is more electronegative and pulls the shared electrons toward itself",
        "Donates an electron completely to hydrogen",
        "Is larger than hydrogen",
      ],
      correctIndex: 1,
      explanation:
        "Fluorine is the most electronegative element, so it draws the shared pair closer, building up δ− on F and leaving δ+ on H. The electrons are shifted, not transferred — that is what makes the bond polar covalent rather than ionic.",
    },
    {
      question: "What is the first step in drawing any Lewis structure?",
      options: [
        "Add double bonds to the central atom",
        "Count the total number of valence electrons",
        "Place lone pairs on hydrogen",
        "Choose the most electronegative atom as the center",
      ],
      correctIndex: 1,
      explanation:
        "Everything in a Lewis structure is constrained by the total valence-electron count, so you must establish that number first (adjusting for ionic charge). The central atom is the least electronegative atom, never hydrogen, and only later steps add multiple bonds.",
    },
    {
      question: "All three C–O bonds in the carbonate ion (CO₃²⁻) are found to be identical in length. This is best explained by:",
      options: [
        "A measurement error",
        "Resonance: the true structure is a hybrid of equivalent contributing structures",
        "The ion having only single bonds",
        "Carbon being more electronegative than oxygen",
      ],
      correctIndex: 1,
      explanation:
        "No single Lewis structure can show three equal C–O bonds, yet experiment finds them identical. The bonding electrons are delocalized over all three bonds — a resonance hybrid — making each bond intermediate between a single and a double bond.",
    },
    {
      question: "Compared with a nitrogen-nitrogen single bond, the triple bond in N₂ is:",
      options: [
        "Longer and weaker",
        "Shorter and stronger",
        "Identical in length and strength",
        "Longer and stronger",
      ],
      correctIndex: 1,
      explanation:
        "Higher bond order packs more shared electron density between the nuclei, pulling them closer (shorter) and demanding more energy to break (stronger). The very strong N≡N triple bond is why atmospheric nitrogen is so unreactive.",
    },
  ],
};

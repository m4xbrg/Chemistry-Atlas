import type { Topic } from "./types";

export const topic: Topic = {
  slug: "molecular-shapes",
  course: "gc1",
  title: "Molecular Shapes",
  tagline:
    "A molecule is not a flat formula on paper — it is a three-dimensional object, and its shape decides almost everything it does.",
  icon: "shapes",
  accent: "rose",
  difficulty: "Intermediate",
  estMinutes: 30,
  bigIdea:
    "A molecule's three-dimensional shape — set by electron-group repulsion — controls its polarity and therefore most of its real-world behavior.",
  overview:
    "A Lewis structure tells you which atoms are bonded, but not how the molecule sits in space — and space is where chemistry happens. This module builds shape from one simple idea: groups of electrons around a central atom push each other as far apart as possible. From that single rule you get the standard VSEPR geometries, you learn how lone pairs bend the picture, and you see how shape plus bond polarity decides whether a whole molecule is polar. The payoff is huge: solubility, smell, taste, and the way enzymes and DNA work all trace back to molecular shape.",
  sections: [
    {
      heading: "Why Molecules Have a Shape at All",
      intuition:
        "Tie several balloons together at their knots and let go. You never have to tell them what to do — they automatically spread out to point in different directions, because each balloon takes up room and they all push on each other. Two balloons end up opposite each other; three splay into a flat triangle; four pop into a 3-D pyramid-like spread. The electrons around an atom behave exactly the same way. Each bond or lone pair is a cloud of negative charge that takes up space, and like charges repel, so the clouds swing apart until they are as far from one another as geometry allows. The molecule's shape is just the leftover arrangement once everything has pushed away from everything else.",
      formal:
        "VSEPR theory (Valence-Shell Electron-Pair Repulsion) treats every region of electron density around a central atom as an electron group: a single, double, or triple bond each counts as one group (the bond's electrons all point the same way), and each lone pair counts as one group. Because electron groups are regions of negative charge, they orient themselves to minimize mutual repulsion — that is, to maximize the angular separation between groups. The number of electron groups fixes the electron-group geometry; the positions of the atoms within that arrangement define the molecular shape we actually observe.",
      checkpoint: {
        question:
          "In VSEPR, how many electron groups does a carbon atom with one C=O double bond and two C–H single bonds have?",
        options: ["2", "3", "4", "6"],
        correctIndex: 1,
        explanation:
          "A double bond counts as a single electron group (all its electrons point in one direction), so C=O is one group, and each C–H is one group: 1 + 1 + 1 = 3 electron groups. The count of groups — not the count of bonds or electrons — is what sets the geometry.",
      },
    },
    {
      heading: "The VSEPR Geometries",
      intuition:
        "Once you accept that electron groups spread out as far as possible, the common shapes basically draw themselves. Two groups have nowhere to go but opposite ends of a straight line. Three groups settle into a flat triangle, like a peace sign or the spokes of a Mercedes badge. Four groups can't all lie flat without crowding, so they pop into three dimensions and point at the corners of a tetrahedron, like the legs of a camera tripod plus a pole straight up. The twist: a lone pair is a cloud with no second atom tugging it in, so it spreads out a little more aggressively than a bonding pair and squeezes the bonding angles slightly smaller — which is why real shapes get 'bent' or 'pyramidal' versions.",
      formal:
        "For two electron groups the geometry is linear with a 180° bond angle. Three groups give trigonal planar at 120°. Four groups give tetrahedral at 109.5°. Lone pairs occupy electron-group positions but are not 'seen' as part of the molecular shape, and because a lone pair is held by only one nucleus it occupies more angular space and repels more strongly than a bonding pair. So a four-group central atom with one lone pair is trigonal pyramidal (ammonia, NH₃, ≈ 107°) and with two lone pairs is bent (water, H₂O, ≈ 104.5°) — each lone pair compresses the H–X–H angle below the ideal 109.5°.",
      keyEquation:
        "2 groups → linear 180°   |   3 groups → trigonal planar 120°   |   4 groups → tetrahedral 109.5°",
      workedExample: {
        prompt:
          "Use the Lewis structure of ammonia, NH₃, to predict its molecular shape and bond angle.",
        solution:
          "Step 1 — Count valence electrons. Nitrogen contributes 5, each hydrogen contributes 1: 5 + 3(1) = 8 valence electrons (4 pairs).\n\nStep 2 — Build the Lewis structure. Put N in the center, bond it to three H atoms (that uses 3 pairs), and place the last pair as a lone pair on N. Nitrogen now has 3 bonding pairs and 1 lone pair.\n\nStep 3 — Count electron groups on the central atom. 3 bonds + 1 lone pair = 4 electron groups → the electron-group geometry is tetrahedral.\n\nStep 4 — Name the molecular shape. With 4 groups but only 3 of them bonded to atoms, the shape of the atoms is trigonal pyramidal (a tripod with N at the apex).\n\nStep 5 — Adjust the angle for the lone pair. The ideal tetrahedral angle is 109.5°, but the lone pair pushes harder than the bonds, compressing the H–N–H angle to about 107°.",
      },
      goDeeper: {
        heading: "Hybridization — an above-GC1 way to label the same geometry",
        body:
          "Beyond GC1, the same shapes are often described with orbital hybridization. The idea: a central atom's one s and some p orbitals mathematically mix into a set of equivalent hybrid orbitals that point along the VSEPR directions. Two electron groups → sp hybridization (linear, e.g. the carbon in CO₂). Three groups → sp² (trigonal planar, e.g. the carbon in formaldehyde). Four groups → sp³ (tetrahedral, e.g. the carbon in methane, and also the nitrogen in NH₃ and oxygen in H₂O, where lone pairs occupy sp³ hybrids). Hybridization does not predict anything VSEPR doesn't already give you at this level — it is a bonding-theory bookkeeping language you will meet in organic chemistry. For GC1, count electron groups and read off the geometry directly.",
      },
      checkpoint: {
        question:
          "Methane (CH₄) and water (H₂O) both have four electron groups on the central atom. Why is water bent at ≈ 104.5° while methane is a perfect tetrahedron at 109.5°?",
        options: [
          "Water has fewer electron groups than methane",
          "Oxygen is smaller than carbon, so its bonds shrink",
          "Water's two lone pairs repel more strongly than bonds, compressing the H–O–H angle",
          "Methane is polar and water is nonpolar",
        ],
        correctIndex: 2,
        explanation:
          "Both central atoms have four electron groups, so both start from the tetrahedral arrangement. Methane's four groups are all identical bonding pairs, giving the ideal 109.5°. Water has two bonding pairs and two lone pairs; lone pairs occupy more space and repel more strongly, squeezing the bonding angle down to about 104.5° and producing a bent shape.",
      },
    },
    {
      heading: "Molecular Polarity",
      intuition:
        "Picture each polar bond as a tiny arrow: it points toward the greedier atom — the one that hogs the shared electrons — leaving that end slightly negative and the other end slightly positive. Whether the whole molecule is polar is a tug-of-war between these arrows. If the molecule is symmetric, equal arrows pull in opposite directions and exactly cancel, like a perfectly balanced rope-pull that doesn't move — the molecule is nonpolar even though it contains polar bonds. If the arrows don't cancel — because the shape is bent, or one side is different — they add up to a net pull and the molecule is polar, with a genuine positive end and negative end. Shape is the referee that decides whether the bond arrows cancel.",
      formal:
        "A bond is polar when the two bonded atoms differ in electronegativity, creating a bond dipole pointing from the δ+ atom toward the δ− atom. A molecule's overall polarity is the vector sum of its bond dipoles, and that sum depends on molecular geometry. In a symmetric geometry where identical bond dipoles point in balanced, opposing directions, the vectors cancel and the molecule is nonpolar (zero net dipole moment). When the geometry is asymmetric — or lone pairs make one side electron-rich — the bond dipoles do not cancel and the molecule has a net dipole moment, making it polar.",
      workedExample: {
        prompt:
          "Carbon dioxide (CO₂) and water (H₂O) both contain only polar bonds, yet CO₂ is nonpolar and H₂O is polar. Explain why, using shape.",
        solution:
          "Step 1 — Find the shapes. CO₂: carbon has two electron groups (two C=O double bonds, no lone pairs on C) → linear, O=C=O at 180°. H₂O: oxygen has four electron groups (two O–H bonds + two lone pairs) → bent, ≈ 104.5°.\n\nStep 2 — Draw the bond dipoles. In CO₂ each C=O dipole points from C toward the more electronegative O. In H₂O each O–H dipole points from H toward the more electronegative O.\n\nStep 3 — Add the dipole vectors. CO₂ is linear and symmetric: the two C=O dipoles are equal and point in exactly opposite directions (←→), so they cancel and the net dipole is zero → CO₂ is nonpolar.\n\nStep 4 — Compare with water. H₂O is bent, so its two O–H dipoles do not point opposite each other; they partly add, giving a net dipole pointing from the H side toward the O (the lone-pair side) → H₂O is polar.\n\nConclusion: identical bond types, opposite molecular polarity — the difference is entirely the geometry. Linear CO₂ cancels; bent H₂O does not.",
      },
      checkpoint: {
        question:
          "Carbon tetrachloride (CCl₄) has four polar C–Cl bonds arranged tetrahedrally. Is the molecule polar or nonpolar?",
        options: [
          "Polar, because every C–Cl bond is polar",
          "Nonpolar, because the four symmetric bond dipoles cancel",
          "Polar, because chlorine is heavier than carbon",
          "Nonpolar, because C–Cl bonds are actually nonpolar",
        ],
        correctIndex: 1,
        explanation:
          "Each C–Cl bond is polar, but the tetrahedral arrangement is perfectly symmetric: the four equal bond dipoles point toward the corners of a tetrahedron and their vector sum is exactly zero. Polar bonds plus a symmetric shape gives a nonpolar molecule — the same logic that makes CO₂ nonpolar.",
      },
    },
    {
      heading: "Why Shape Matters",
      intuition:
        "Shape is not academic bookkeeping — it is the reason oil and water won't mix, the reason a lemon smells like a lemon, and the reason a single mis-shaped protein can cause disease. 'Like dissolves like' is really a shape-and-polarity statement: polar water happily surrounds polar or charged molecules but turns its back on greasy nonpolar oil, so they separate into layers. Your nose and tongue don't measure a molecule's formula — they feel its shape, like a key sliding into a lock. Receptors in your nose have pockets that only certain molecular shapes fit, which is why two molecules with the same atoms but mirror-image shapes can smell completely different (one form of carvone smells like spearmint, the other like caraway). Enzymes grab their targets by shape, and DNA copies itself because its bases are shaped to pair only with their correct partner. Get the shape wrong and the chemistry of life stops working.",
      formal:
        "Because intermolecular attraction depends on polarity, and polarity depends on shape, molecular geometry governs macroscopic behavior. Solubility follows the 'like dissolves like' principle: polar solvents dissolve polar/ionic solutes, nonpolar solvents dissolve nonpolar solutes, because favorable solvent–solute interactions form only when polarities match. Molecular recognition — olfaction, gustation, enzyme catalysis, antibody binding, and DNA base pairing — depends on complementary three-dimensional shape and matching polar/nonpolar surface patches, so a binding site accepts only molecules whose geometry and charge distribution fit it. Stereoisomers with identical formulas but different spatial arrangements can therefore have entirely different biological activity, which is why molecular shape is central to pharmacology and biochemistry.",
      checkpoint: {
        question:
          "Why does nonpolar oil fail to dissolve in polar water?",
        options: [
          "Oil molecules are too large to fit between water molecules",
          "Water's polar molecules interact far more favorably with each other than with nonpolar oil, so the two separate",
          "Oil is chemically destroyed by water",
          "Water has no shape, so it cannot surround oil",
        ],
        correctIndex: 1,
        explanation:
          "'Like dissolves like.' Polar water molecules attract one another strongly through their dipoles and gain little by surrounding nonpolar oil, which has no matching polarity. Mixing would cost more favorable interactions than it creates, so the system minimizes energy by keeping oil and water in separate layers.",
      },
    },
  ],
  keyTerms: [
    {
      term: "VSEPR theory",
      definition:
        "Valence-Shell Electron-Pair Repulsion: electron groups around a central atom spread out to minimize repulsion, setting molecular shape.",
    },
    {
      term: "Electron group",
      definition:
        "A region of electron density around a central atom — any single, double, or triple bond, or a lone pair — counted as one unit for geometry.",
    },
    {
      term: "Lone pair",
      definition:
        "A pair of valence electrons not shared in a bond; it occupies space, repels more strongly than a bonding pair, and distorts bond angles.",
    },
    {
      term: "Bond angle",
      definition:
        "The angle formed between two bonds at a central atom — 180° linear, 120° trigonal planar, 109.5° tetrahedral (reduced by lone pairs).",
    },
    {
      term: "Tetrahedral",
      definition:
        "The geometry of four electron groups, pointing toward the corners of a tetrahedron at ≈ 109.5° (e.g. methane, CH₄).",
    },
    {
      term: "Bond dipole",
      definition:
        "The charge separation in a polar bond, pointing from the δ+ atom toward the more electronegative δ− atom.",
    },
    {
      term: "Molecular polarity",
      definition:
        "The net dipole of a molecule — the vector sum of its bond dipoles, which depends on molecular geometry; zero means nonpolar.",
    },
    {
      term: "Like dissolves like",
      definition:
        "The rule that polar solvents dissolve polar/ionic solutes and nonpolar solvents dissolve nonpolar solutes, because matching polarities interact favorably.",
    },
  ],
  quiz: [
    {
      question:
        "According to VSEPR, what determines the shape of a molecule?",
      options: [
        "The total number of atoms in the molecule",
        "The mutual repulsion of electron groups around the central atom",
        "The molecular mass",
        "The number of protons in the central atom",
      ],
      correctIndex: 1,
      explanation:
        "VSEPR says electron groups (bonds and lone pairs) around the central atom repel and spread as far apart as possible. That arrangement, not the atom count or mass, sets the geometry.",
    },
    {
      question:
        "A central atom has two electron groups and no lone pairs. Its molecular shape and bond angle are:",
      options: [
        "Bent, 104.5°",
        "Trigonal planar, 120°",
        "Linear, 180°",
        "Tetrahedral, 109.5°",
      ],
      correctIndex: 2,
      explanation:
        "Two electron groups push to opposite sides of the central atom — a straight line — giving a linear shape with a 180° bond angle (e.g. CO₂).",
    },
    {
      question:
        "Why is the H–O–H angle in water (≈ 104.5°) smaller than the ideal tetrahedral angle of 109.5°?",
      options: [
        "Water has only three electron groups",
        "Oxygen's two lone pairs repel more strongly than bonding pairs and compress the angle",
        "Hydrogen atoms repel each other strongly",
        "Water is a linear molecule",
      ],
      correctIndex: 1,
      explanation:
        "Oxygen has four electron groups (two bonds + two lone pairs), so it starts tetrahedral. Lone pairs occupy more space and repel harder than bonding pairs, squeezing the H–O–H angle below 109.5°.",
    },
    {
      question:
        "How many electron groups are on the nitrogen in ammonia (NH₃), and what is its molecular shape?",
      options: [
        "3 groups; trigonal planar",
        "4 groups; tetrahedral",
        "4 groups; trigonal pyramidal",
        "2 groups; linear",
      ],
      correctIndex: 2,
      explanation:
        "Nitrogen has three N–H bonds plus one lone pair = 4 electron groups (electron-group geometry tetrahedral). With only three positions occupied by atoms, the molecular shape is trigonal pyramidal (≈ 107°).",
    },
    {
      question:
        "CO₂ contains two polar C=O bonds, yet the molecule is nonpolar. Why?",
      options: [
        "C=O bonds are nonpolar",
        "CO₂ is bent, so the dipoles add",
        "CO₂ is linear and symmetric, so the two equal bond dipoles point opposite and cancel",
        "Carbon and oxygen have identical electronegativity",
      ],
      correctIndex: 2,
      explanation:
        "The C=O bonds are polar, but CO₂'s linear, symmetric shape makes the two equal bond dipoles point in exactly opposite directions. Their vector sum is zero, so the molecule is nonpolar.",
    },
    {
      question:
        "Which statement correctly relates shape to polarity?",
      options: [
        "Any molecule with polar bonds is polar",
        "A molecule's polarity is the vector sum of its bond dipoles, which depends on its geometry",
        "Only molecules with lone pairs can be polar",
        "Molecular shape has no effect on polarity",
      ],
      correctIndex: 1,
      explanation:
        "Polarity is the vector sum of bond dipoles, and geometry decides whether those dipoles cancel. Symmetric shapes can cancel polar bonds (CO₂, CCl₄); asymmetric or bent shapes do not (H₂O).",
    },
    {
      question:
        "The 'like dissolves like' rule predicts that a nonpolar substance will dissolve best in:",
      options: [
        "Water, a polar solvent",
        "A nonpolar solvent",
        "Any solvent, since polarity does not matter",
        "An ionic compound",
      ],
      correctIndex: 1,
      explanation:
        "Solubility is favorable when solute and solvent polarities match. A nonpolar substance interacts favorably with a nonpolar solvent, but not with polar water — which is why oil and water separate.",
    },
    {
      question:
        "Why can two molecules with the same chemical formula smell completely different (e.g. the two forms of carvone)?",
      options: [
        "They have different numbers of atoms",
        "Smell receptors respond to molecular shape, and mirror-image shapes fit different receptor pockets",
        "One is heavier than the other",
        "Smell depends only on molecular mass, not shape",
      ],
      correctIndex: 1,
      explanation:
        "Olfactory receptors recognize molecules by complementary three-dimensional shape, like a key in a lock. Same-formula molecules with different spatial arrangements fit different receptors and therefore smell different — a direct, everyday consequence of molecular shape.",
    },
  ],
};

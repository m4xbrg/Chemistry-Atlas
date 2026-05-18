import type { Topic } from "./types";

export const topic: Topic = {
  slug: "electronic-structure",
  course: "gc1",
  title: "Electronic Structure of Atoms",
  tagline: "Electrons don't orbit like planets — they live in layered, quantized addresses, and that's why chemistry works.",
  icon: "orbit",
  accent: "violet",
  difficulty: "Beginner",
  estMinutes: 35,
  bigIdea:
    "Electrons can only occupy specific energy levels, and the outermost ones — the valence electrons — decide almost everything about how an element behaves.",
  overview:
    "This module replaces the cartoon of electrons circling the nucleus with the real picture: quantized energy levels and orbitals. You'll learn why atoms emit specific colors of light, how to write an electron configuration, and why valence electrons are the single most important thing to know about an atom. The full quantum-number formalism is available as an optional 'Go deeper' — it's above GC1 level.",
  sections: [
    {
      heading: "From Orbits to Energy Levels",
      intuition:
        "An electron isn't like a planet on a smooth ramp where any height is allowed. It's more like a person on a staircase: you can stand on step 1 or step 2, but never hovering between steps. Electrons can only have certain allowed energies — the in-between values are simply forbidden. This 'only-certain-values-allowed' idea is what 'quantized' means, and it is the central surprise of atomic structure.",
      formal:
        "Early models pictured electrons in fixed circular orbits (the Bohr model). The Bohr model correctly captured that electron energies are quantized — restricted to discrete levels — but failed for atoms with more than one electron. The modern model keeps quantized energy levels but replaces precise orbits with orbitals: regions of space where an electron is most likely to be found. We can know probabilities of location, not exact paths.",
      checkpoint: {
        question: "Saying electron energy is 'quantized' means:",
        options: [
          "Electrons have no energy",
          "Electrons can only have specific allowed energy values",
          "Electrons can have any energy",
          "Energy increases continuously",
        ],
        correctIndex: 1,
        explanation:
          "Quantized = restricted to discrete allowed values, like steps on a staircase rather than a continuous ramp.",
      },
    },
    {
      heading: "Why Atoms Glow Specific Colors",
      intuition:
        "Drop sodium into a flame and it glows a sharp yellow-orange — always that exact color, never random. Here's why: an electron kicked to a higher step must eventually fall back down, and when it falls it releases the energy difference as light of one precise color. Because the steps are fixed, the colors are fixed. Each element has its own staircase, so each element has its own signature colors — an atomic fingerprint.",
      formal:
        "When an electron absorbs energy it jumps to a higher level (excitation); when it falls back it emits a photon whose energy exactly equals the gap between levels. Since each element has a unique set of energy levels, it emits a unique pattern of wavelengths — its emission spectrum. This is the basis of flame tests and how astronomers identify elements in distant stars.",
      keyEquation: "photon energy = E(high level) − E(low level)",
      checkpoint: {
        question: "An atom emits light when an electron:",
        options: [
          "Absorbs a photon and jumps up",
          "Falls from a higher level to a lower level",
          "Leaves the atom entirely",
          "Stays in the same level",
        ],
        correctIndex: 1,
        explanation:
          "Emission happens on the way down: the electron releases the energy gap as a photon. Absorption (jumping up) takes energy in.",
      },
    },
    {
      heading: "Shells, Subshells & Orbitals",
      intuition:
        "Think of an atom's electrons as living in an apartment building. The building has floors (shells) numbered 1, 2, 3…; higher floors are farther from the ground (nucleus) and higher energy. Each floor has differently shaped rooms (subshells: s, p, d, f), and each room has a fixed number of beds — and every bed holds at most two electrons. Filling the building bottom-up, two electrons per bed, is the whole game.",
      formal:
        "Electrons occupy shells (energy levels n = 1, 2, 3, …). Each shell contains subshells labeled s, p, d, f. Each subshell holds a fixed number of electrons: s holds 2, p holds 6, d holds 10, f holds 14. Any single orbital holds at most two electrons. Higher shells are higher in energy and, on average, farther from the nucleus.",
      goDeeper: {
        heading: "The four quantum numbers and the Pauli exclusion principle",
        body:
          "Each electron is fully specified by four quantum numbers, like a postal address. The principal quantum number n (1, 2, 3…) sets the energy level and size. The angular-momentum number ℓ sets the subshell shape: ℓ = 0 is s (spherical), 1 is p (dumbbell), 2 is d, 3 is f. The magnetic quantum number mℓ sets the orbital's spatial orientation. The spin quantum number mₛ (+½ or −½) is the electron's intrinsic spin.\n\nThe Pauli exclusion principle states that no two electrons in one atom can share all four quantum numbers. The direct consequence: an orbital holds at most two electrons, and they must have opposite spins. This formalism is above GC1 — you can reason about configurations and valence electrons perfectly well without it — but it is exactly why each subshell has the capacity it does.",
      },
      checkpoint: {
        question: "What is the maximum number of electrons in a single orbital?",
        options: ["1", "2", "6", "8"],
        correctIndex: 1,
        explanation:
          "Any one orbital holds at most two electrons. (A p subshell holds 6 because it contains three orbitals.)",
      },
    },
    {
      heading: "Electron Configuration",
      intuition:
        "Filling an atom with electrons is like seating guests in that apartment building cheaply: everyone takes the lowest available bed first. Write down which rooms fill, in order, and you have the atom's electron configuration — a compact recipe for where every electron lives. It looks intimidating but it's just 'lowest energy first, two per orbital.'",
      formal:
        "Electron configuration lists how electrons populate subshells in a ground-state atom, filling lowest energy first (the Aufbau principle). Within a subshell, electrons occupy separate orbitals singly before pairing (Hund's rule). Notation gives each subshell with an electron count as a superscript. Note that 4s fills before 3d because it is slightly lower in energy.",
      keyEquation: "Oxygen (Z = 8): 1s² 2s² 2p⁴",
      workedExample: {
        prompt: "Write the ground-state electron configuration of sulfur (Z = 16).",
        solution:
          "Fill lowest-energy subshells first, tracking capacities (s=2, p=6):\n\n1s² (2) → 2s² (4) → 2p⁶ (10) → 3s² (12) → 3p⁴ (16).\n\nConfiguration: 1s² 2s² 2p⁶ 3s² 3p⁴. The total superscripts add to 16, matching Z.",
      },
      checkpoint: {
        question: "Which configuration is correct for nitrogen (Z = 7)?",
        options: [
          "1s² 2s² 2p³",
          "1s² 2s² 2p⁵",
          "1s² 2s³ 2p²",
          "1s² 2p⁵",
        ],
        correctIndex: 0,
        explanation:
          "Fill 1s² (2), 2s² (4), then 3 more in 2p → 2p³. Superscripts total 7 = Z.",
      },
    },
    {
      heading: "Valence Electrons: What Actually Matters",
      intuition:
        "If you only remember one thing from this module, make it this: an atom's chemistry is almost entirely the story of its outermost electrons. The deep inner electrons are buried and inert; the outer ones are what touch the world and form bonds. That's why two elements in the same column behave alike despite very different sizes — they have the same number of outer electrons.",
      formal:
        "Valence electrons are the electrons in the outermost shell. They govern bonding, reactivity, and an element's group in the periodic table. Elements in the same group share the same valence configuration and therefore similar chemistry — e.g., all alkali metals end in s¹ and readily lose that one electron. This directly sets up the next module, Periodic Trends.",
      checkpoint: {
        question:
          "Magnesium is 1s² 2s² 2p⁶ 3s². How many valence electrons does it have?",
        options: ["2", "8", "10", "12"],
        correctIndex: 0,
        explanation:
          "Valence electrons are those in the outermost shell (n = 3). Only the 3s² electrons are there → 2 valence electrons, matching group 2.",
      },
    },
  ],
  keyTerms: [
    { term: "Quantized", definition: "Restricted to specific discrete values rather than a continuous range." },
    { term: "Orbital", definition: "A region of space where an electron is most likely found; holds up to two electrons." },
    { term: "Emission spectrum", definition: "The unique set of light wavelengths an element emits as excited electrons fall back down." },
    { term: "Shell", definition: "An energy level (n = 1, 2, 3…); higher shells are higher energy and farther out." },
    { term: "Electron configuration", definition: "The notation describing how electrons fill subshells in an atom." },
    { term: "Aufbau principle", definition: "Electrons fill the lowest-energy available subshells first." },
    { term: "Hund's rule", definition: "Electrons fill empty orbitals of a subshell singly before pairing up." },
    { term: "Valence electrons", definition: "Outermost-shell electrons; they govern bonding and reactivity." },
  ],
  quiz: [
    {
      question: "The Bohr model's key correct insight was that electron energies are:",
      options: [
        "Continuous",
        "Quantized into discrete levels",
        "Always zero",
        "Identical for all atoms",
      ],
      correctIndex: 1,
      explanation:
        "Bohr correctly introduced quantized energy levels; it failed mainly for multi-electron atoms, which the orbital model handles.",
    },
    {
      question: "A sodium flame test glows a fixed yellow-orange because:",
      options: [
        "Sodium reflects yellow light",
        "Electrons fall between fixed energy levels, emitting a fixed wavelength",
        "The flame is always yellow",
        "Sodium absorbs all other colors",
      ],
      correctIndex: 1,
      explanation:
        "Fixed energy gaps produce fixed photon energies (colors) — an elemental fingerprint.",
    },
    {
      question: "How many electrons can a p subshell hold in total?",
      options: ["2", "6", "10", "14"],
      correctIndex: 1,
      explanation:
        "A p subshell has three orbitals × 2 electrons each = 6 electrons.",
    },
    {
      question: "The ground-state configuration of fluorine (Z = 9) is:",
      options: [
        "1s² 2s² 2p⁵",
        "1s² 2s² 2p⁶",
        "1s² 2s³ 2p⁴",
        "1s² 2p⁷",
      ],
      correctIndex: 0,
      explanation:
        "1s² (2) + 2s² (4) + 2p⁵ (9). Superscripts total 9 = Z.",
    },
    {
      question: "Which principle says electrons fill the lowest-energy subshells first?",
      options: [
        "Hund's rule",
        "The Pauli exclusion principle",
        "The Aufbau principle",
        "The uncertainty principle",
      ],
      correctIndex: 2,
      explanation:
        "The Aufbau ('building-up') principle: lowest-energy orbitals fill first.",
    },
    {
      question:
        "Chlorine is 1s² 2s² 2p⁶ 3s² 3p⁵. How many valence electrons does it have?",
      options: ["5", "7", "8", "17"],
      correctIndex: 1,
      explanation:
        "Outermost shell is n = 3: 3s² + 3p⁵ = 7 valence electrons, matching group 17.",
    },
    {
      question:
        "Two elements in the same group behave similarly mainly because they share the same:",
      options: [
        "Number of neutrons",
        "Atomic mass",
        "Number of valence electrons",
        "Number of shells",
      ],
      correctIndex: 2,
      explanation:
        "Same valence-electron count → same bonding behavior, which is what defines a group's shared chemistry.",
    },
    {
      question: "For potassium, the 4s subshell fills before 3d because:",
      options: [
        "3d does not exist",
        "4s is slightly lower in energy than 3d",
        "4s is closer to the nucleus than 1s",
        "Electrons prefer higher shells",
      ],
      correctIndex: 1,
      explanation:
        "Subshell energies overlap between shells; 4s sits slightly below 3d, so it fills first under the Aufbau principle.",
    },
  ],
};

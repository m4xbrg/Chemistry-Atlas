import type { Lesson } from "../types/course";

const matterSummary = [
  "Matter is classified by composition: pure substances have fixed composition; mixtures have variable composition.",
  "Elements contain one kind of atom, while compounds contain atoms of two or more elements chemically combined.",
  "Atomic number identifies the element; mass number counts protons plus neutrons.",
  "Isotopes have the same number of protons but different numbers of neutrons.",
  "Ions form when atoms gain or lose electrons; the nucleus does not change during ordinary ion formation.",
];

export const unit1Lessons: Lesson[] = [
  {
    id: "lesson-1-1",
    unitId: "unit-1",
    lessonNumber: "1.1",
    title: "Classifying Matter",
    status: "available",
    estimatedMinutes: 45,
    objectives: [
      "Classify matter as a pure substance or a mixture.",
      "Distinguish elements from compounds.",
      "Distinguish homogeneous mixtures from heterogeneous mixtures.",
      "Use composition as the main evidence for classification.",
    ],
    sections: [
      {
        id: "u1-l1-s1",
        heading: "Composition Is the Starting Point",
        body: [
          "Chemists classify matter by asking what particles are present and whether the composition is fixed. A pure substance has a constant composition throughout the sample. A mixture contains two or more substances physically combined, so its composition can vary from sample to sample.",
          "Classification is not based only on appearance. Salt water looks uniform, but it is still a mixture because the ratio of salt to water can change. Pure table salt is a compound because every sample contains sodium and chloride in a fixed chemical ratio.",
        ],
      },
      {
        id: "u1-l1-s2",
        heading: "Elements and Compounds",
        body: [
          "An element is a pure substance made of only one kind of atom. Copper, oxygen, carbon, and neon are elements. Each element is identified by its atomic number, which is the number of protons in its atoms.",
          "A compound is a pure substance made of atoms of two or more elements chemically combined. Water is a compound because it contains hydrogen and oxygen atoms bonded in a fixed ratio. Compounds can be broken into simpler substances only by chemical changes.",
        ],
        bullets: [
          "Element: one kind of atom, such as Fe or He.",
          "Compound: two or more elements chemically combined, such as H2O or NaCl.",
          "Mixture: substances physically combined, such as air, soil, or salt water.",
        ],
      },
      {
        id: "u1-l1-s3",
        heading: "Homogeneous and Heterogeneous Mixtures",
        body: [
          "A homogeneous mixture has uniform composition at the scale being observed. Solutions such as vinegar, brass, and filtered air are homogeneous mixtures because each small portion has the same general composition.",
          "A heterogeneous mixture has visibly or measurably different parts. Granite, muddy water, cereal in milk, and oil-and-water mixtures are heterogeneous because the composition depends on which portion is sampled.",
        ],
      },
    ],
    keyTerms: [
      { term: "Pure substance", definition: "Matter with fixed composition and consistent properties throughout a sample." },
      { term: "Mixture", definition: "A physical combination of two or more substances with variable composition." },
      { term: "Element", definition: "A pure substance made of atoms with the same number of protons." },
      { term: "Compound", definition: "A pure substance made of atoms of two or more elements chemically combined." },
      { term: "Homogeneous mixture", definition: "A mixture with uniform composition throughout the observed sample." },
      { term: "Heterogeneous mixture", definition: "A mixture with nonuniform composition or visibly different parts." },
    ],
    notebookSummary: matterSummary,
    workedExamples: [
      {
        title: "Classifying Salt Water",
        problem: "Is salt water an element, compound, homogeneous mixture, or heterogeneous mixture?",
        steps: [
          "Salt water contains more than one substance: water and dissolved sodium chloride.",
          "The amount of salt can vary, so the composition is not fixed.",
          "A well-stirred sample is uniform throughout.",
        ],
        answer: "Salt water is a homogeneous mixture.",
      },
      {
        title: "Classifying Carbon Dioxide",
        problem: "Classify carbon dioxide, CO2.",
        steps: [
          "CO2 contains carbon and oxygen atoms.",
          "The atoms are chemically bonded in a fixed ratio.",
          "A pure sample of CO2 has constant composition.",
        ],
        answer: "Carbon dioxide is a compound.",
      },
    ],
    practiceProblemIds: ["u1-p1", "u1-p2", "u1-p3", "u1-p4"],
    summary:
      "Matter is classified by composition: elements and compounds are pure substances, while homogeneous and heterogeneous mixtures have variable composition.",
  },
  {
    id: "lesson-1-2",
    unitId: "unit-1",
    lessonNumber: "1.2",
    title: "Properties, Changes, and Separation",
    status: "available",
    estimatedMinutes: 50,
    objectives: [
      "Distinguish physical properties from chemical properties.",
      "Identify physical and chemical changes.",
      "Choose separation methods based on physical properties.",
      "Explain why separation of mixtures does not require changing chemical identity.",
    ],
    sections: [
      {
        id: "u1-l2-s1",
        heading: "Properties Describe Matter",
        body: [
          "A physical property can be observed or measured without changing a substance into a different substance. Density, color, conductivity, melting point, boiling point, solubility, and magnetism are physical properties.",
          "A chemical property describes how a substance can change into a different substance. Flammability, corrosion, acidity, and reactivity with oxygen are chemical properties because observing them requires a chemical reaction.",
        ],
      },
      {
        id: "u1-l2-s2",
        heading: "Physical Change and Chemical Change",
        body: [
          "A physical change alters state, shape, size, or arrangement while the chemical identity remains the same. Melting, freezing, dissolving, crushing, and filtering are physical changes.",
          "A chemical change forms one or more new substances. Evidence may include gas production, a precipitate, a lasting color change, heat or light production, or a new odor, but evidence must be interpreted carefully. Boiling makes bubbles, for example, but it is a physical change because the bubbles are vapor of the same substance.",
        ],
      },
      {
        id: "u1-l2-s3",
        heading: "Separating Mixtures",
        body: [
          "Mixtures can be separated by physical methods because their substances are not chemically bonded into a single pure substance. The best method depends on which physical properties are different.",
          "Filtration separates an insoluble solid from a liquid. Distillation separates liquids or dissolved solids based on boiling point differences. Chromatography separates components based on how strongly they move with a solvent and stick to a surface. Magnetism can remove magnetic substances such as iron from nonmagnetic material.",
        ],
        bullets: [
          "Filtration: particle size and solubility.",
          "Distillation: boiling point.",
          "Chromatography: attraction to mobile and stationary phases.",
          "Evaporation: volatility of the solvent.",
          "Magnetic separation: magnetic behavior.",
        ],
      },
    ],
    keyTerms: [
      { term: "Physical property", definition: "A property observed without changing a substance's chemical identity." },
      { term: "Chemical property", definition: "A property involving the ability to form different substances." },
      { term: "Physical change", definition: "A change in form, state, or appearance without changing chemical identity." },
      { term: "Chemical change", definition: "A process that produces one or more substances with new chemical identities." },
      { term: "Filtration", definition: "A separation method that traps particles while a fluid passes through." },
      { term: "Distillation", definition: "A separation method based on boiling point and condensation." },
      { term: "Chromatography", definition: "A separation method based on different attractions to moving and stationary materials." },
    ],
    notebookSummary: [
      "Physical properties can be observed without changing identity; chemical properties involve reactivity.",
      "Physical changes keep the same substance; chemical changes produce new substances.",
      "Mixtures are separated by physical properties such as particle size, boiling point, solubility, magnetism, or attraction to a surface.",
    ],
    workedExamples: [
      {
        title: "Choosing a Separation Method",
        problem: "A mixture contains sand and salt. How could the two solids be separated?",
        steps: [
          "Identify a useful physical property: salt dissolves in water, sand does not.",
          "Add water to dissolve the salt.",
          "Filter to remove sand from the salt solution.",
          "Evaporate water to recover the salt.",
        ],
        answer: "Use dissolving, filtration, and evaporation.",
      },
      {
        title: "Classifying a Change",
        problem: "Copper turns green after long exposure to moist air. Is this physical or chemical?",
        steps: [
          "The color change is long-lasting and occurs as copper reacts with substances in air and water.",
          "New copper-containing compounds form on the surface.",
          "Formation of new substances means chemical change.",
        ],
        answer: "Chemical change.",
      },
    ],
    practiceProblemIds: ["u1-p5", "u1-p6", "u1-p7"],
    summary:
      "Properties help identify matter, classify changes, and choose physical methods for separating mixtures.",
  },
  {
    id: "lesson-1-3",
    unitId: "unit-1",
    lessonNumber: "1.3",
    title: "Atomic Theory",
    status: "available",
    estimatedMinutes: 50,
    objectives: [
      "Summarize Dalton's atomic theory in modern language.",
      "Connect atomic theory to the laws of definite and multiple proportions.",
      "Explain how later evidence modified Dalton's original model.",
      "Describe why models change when new evidence appears.",
    ],
    sections: [
      {
        id: "u1-l3-s1",
        heading: "Dalton's Model",
        body: [
          "John Dalton proposed that matter is made of tiny particles called atoms, that atoms of a given element have characteristic properties, and that compounds form when atoms combine in simple whole-number ratios. His theory gave chemistry a particle-level explanation for mass relationships in reactions.",
          "Some parts of Dalton's original model have been revised. Atoms are divisible into subatomic particles, and atoms of the same element can have different masses because of isotopes. The core idea remains powerful: chemical changes rearrange atoms rather than creating or destroying them.",
        ],
      },
      {
        id: "u1-l3-s2",
        heading: "Definite and Multiple Proportions",
        body: [
          "The law of definite proportions says a given compound always contains the same elements in the same mass ratio. Pure water always contains hydrogen and oxygen in a fixed ratio because each water molecule has the same formula, H2O.",
          "The law of multiple proportions says that when two elements form more than one compound, the masses of one element that combine with a fixed mass of the other are in small whole-number ratios. Carbon monoxide and carbon dioxide show this pattern because their formulas differ by whole atoms.",
        ],
      },
      {
        id: "u1-l3-s3",
        heading: "Models Change With Evidence",
        body: [
          "Atomic theory developed through experiments, not guesses alone. Conservation of mass, fixed composition, cathode ray experiments, oil-drop measurements, and gold foil scattering each added evidence about atoms and their parts.",
          "A scientific model is valuable when it explains observations and makes useful predictions. When new evidence appears, the model is refined. Chemistry's atomic model became more detailed as scientists discovered electrons, the nucleus, protons, neutrons, isotopes, and later quantum behavior.",
        ],
      },
    ],
    keyTerms: [
      { term: "Atomic theory", definition: "The model that matter is composed of atoms that combine, separate, and rearrange in chemical changes." },
      { term: "Dalton's atomic theory", definition: "An early atomic model connecting atoms, elements, compounds, and whole-number ratios." },
      { term: "Law of definite proportions", definition: "A compound always contains the same elements in the same mass ratio." },
      { term: "Law of multiple proportions", definition: "Different compounds made from the same elements show small whole-number mass ratios." },
      { term: "Scientific model", definition: "A testable explanation that represents a system and is revised when evidence requires it." },
    ],
    notebookSummary: [
      "Dalton's theory explained elements, compounds, and reactions using atoms.",
      "Compounds form when atoms combine in fixed, whole-number ratios.",
      "Chemical reactions rearrange atoms; ordinary reactions do not create or destroy atoms.",
      "Modern evidence added subatomic particles and isotopes to the model.",
    ],
    workedExamples: [
      {
        title: "Connecting Formula to Definite Proportions",
        problem: "Why does pure water always have a fixed composition?",
        steps: [
          "Water molecules have the formula H2O.",
          "Each molecule contains two hydrogen atoms and one oxygen atom.",
          "A pure sample contains only water molecules, so the atom ratio is fixed.",
        ],
        answer: "Pure water has fixed composition because H2O has a fixed atom ratio.",
      },
      {
        title: "Recognizing Multiple Proportions",
        problem: "Carbon and oxygen form CO and CO2. What atomic-theory idea does this support?",
        steps: [
          "Both compounds contain carbon and oxygen.",
          "For one carbon atom, CO has one oxygen atom and CO2 has two oxygen atoms.",
          "The oxygen amounts differ by a small whole-number ratio.",
        ],
        answer: "The law of multiple proportions.",
      },
    ],
    practiceProblemIds: ["u1-p8", "u1-p9", "u1-p10"],
    summary:
      "Atomic theory explains chemical composition and reactions by treating atoms as conserved particles that combine in fixed ratios.",
  },
  {
    id: "lesson-1-4",
    unitId: "unit-1",
    lessonNumber: "1.4",
    title: "Subatomic Particles and Nuclear Symbols",
    status: "available",
    estimatedMinutes: 55,
    objectives: [
      "Identify the charge, relative mass, and location of protons, neutrons, and electrons.",
      "Use atomic number to identify an element.",
      "Use mass number to calculate neutrons.",
      "Interpret isotope symbols such as carbon-14 and nuclear notation.",
    ],
    sections: [
      {
        id: "u1-l4-s1",
        heading: "Inside the Atom",
        body: [
          "Atoms contain a tiny, dense nucleus surrounded by electrons. The nucleus contains protons and neutrons. Protons have a 1+ charge, neutrons have no charge, and electrons have a 1- charge.",
          "Nearly all of an atom's mass comes from protons and neutrons. Electrons occupy the space around the nucleus and are responsible for most chemical behavior, but their mass is very small compared with the mass of nuclear particles.",
        ],
        bullets: [
          "Proton: 1+ charge, about 1 atomic mass unit, in the nucleus.",
          "Neutron: 0 charge, about 1 atomic mass unit, in the nucleus.",
          "Electron: 1- charge, very small mass, outside the nucleus.",
        ],
      },
      {
        id: "u1-l4-s2",
        heading: "Atomic Number and Mass Number",
        body: [
          "Atomic number is the number of protons in an atom's nucleus. It identifies the element. Every atom with 6 protons is carbon, and every atom with 8 protons is oxygen.",
          "Mass number is the total number of protons and neutrons in a specific atom. It is not the same as the average atomic mass on the periodic table. For one atom or isotope, mass number is a whole number.",
        ],
        bullets: [
          "atomic number = protons",
          "mass number = protons + neutrons",
          "neutrons = mass number - atomic number",
        ],
      },
      {
        id: "u1-l4-s3",
        heading: "Isotope Names and Symbols",
        body: [
          "An isotope is named using the element name and mass number, such as carbon-14 or chlorine-35. The number after the dash is the mass number, not the atomic number.",
          "Nuclear notation places the mass number at upper left and the atomic number at lower left of the element symbol. In text, the same information can be represented with names like carbon-14, which tells you the element and the mass number.",
        ],
      },
    ],
    keyTerms: [
      { term: "Atom", definition: "The smallest unit of an element that retains the identity of that element." },
      { term: "Proton", definition: "A positively charged subatomic particle in the nucleus." },
      { term: "Neutron", definition: "A neutral subatomic particle in the nucleus." },
      { term: "Electron", definition: "A negatively charged subatomic particle outside the nucleus." },
      { term: "Atomic number", definition: "The number of protons in an atom; it identifies the element." },
      { term: "Mass number", definition: "The total number of protons and neutrons in a specific atom." },
      { term: "Nucleus", definition: "The tiny, dense, positively charged center of an atom." },
    ],
    notebookSummary: [
      "Protons are positive, neutrons are neutral, and electrons are negative.",
      "Atomic number = number of protons = element identity.",
      "Mass number = protons + neutrons.",
      "Neutrons = mass number - atomic number.",
      "Neutral atoms have protons = electrons.",
    ],
    workedExamples: [
      {
        title: "Counting Particles in Sodium-23",
        problem: "A neutral atom of sodium-23 has atomic number 11. How many protons, neutrons, and electrons does it have?",
        steps: [
          "Atomic number 11 means 11 protons.",
          "Mass number 23 equals protons plus neutrons.",
          "Neutrons = 23 - 11 = 12.",
          "Neutral atoms have equal protons and electrons, so electrons = 11.",
        ],
        answer: "11 protons, 12 neutrons, and 11 electrons.",
      },
      {
        title: "Identifying an Element",
        problem: "An atom has 17 protons. What element is it?",
        steps: [
          "Element identity is determined by the number of protons.",
          "Atomic number 17 belongs to chlorine.",
          "Neutrons or electrons can change isotope or charge, but not the element identity.",
        ],
        answer: "Chlorine.",
      },
    ],
    practiceProblemIds: ["u1-p11", "u1-p12", "u1-p13"],
    summary:
      "Atomic number, mass number, and charge allow you to count subatomic particles and identify atoms or ions.",
  },
  {
    id: "lesson-1-5",
    unitId: "unit-1",
    lessonNumber: "1.5",
    title: "Isotopes and Average Atomic Mass",
    status: "available",
    estimatedMinutes: 55,
    objectives: [
      "Define isotopes using protons and neutrons.",
      "Explain why average atomic mass is usually not a whole number.",
      "Calculate weighted average atomic mass from isotope masses and abundances.",
      "Use average atomic mass to estimate which isotope is most abundant.",
    ],
    sections: [
      {
        id: "u1-l5-s1",
        heading: "What Isotopes Share and What They Change",
        body: [
          "Isotopes are atoms of the same element with different numbers of neutrons. Because they have the same number of protons, they are the same element. Because they have different numbers of neutrons, they have different mass numbers.",
          "Most chemical behavior depends strongly on electrons and nuclear charge, so isotopes of an element usually behave similarly in ordinary chemical reactions. Their masses differ, and some isotopes are radioactive while others are stable.",
        ],
      },
      {
        id: "u1-l5-s2",
        heading: "Average Atomic Mass",
        body: [
          "The atomic mass shown on the periodic table is a weighted average of the naturally occurring isotopes of an element. It is weighted because more abundant isotopes contribute more strongly to the average.",
          "This is why atomic mass is often not a whole number. Chlorine's atomic mass is close to 35.45 amu because chlorine-35 is more abundant than chlorine-37, not because individual chlorine atoms have 35.45 nucleons.",
        ],
      },
      {
        id: "u1-l5-s3",
        heading: "Calculating a Weighted Average",
        body: [
          "To calculate average atomic mass, convert each percent abundance to a decimal, multiply by the isotope mass, then add the contributions. The result should lie between the isotope masses.",
          "A quick reasonableness check is helpful. If one isotope is much more abundant, the average should be closer to that isotope's mass.",
        ],
        bullets: [
          "average atomic mass = (mass 1 x fractional abundance 1) + (mass 2 x fractional abundance 2) + ...",
          "fractional abundance = percent abundance / 100",
          "The weighted average must fall between the lightest and heaviest isotope masses included.",
        ],
      },
    ],
    keyTerms: [
      { term: "Isotope", definition: "Atoms of the same element with different numbers of neutrons." },
      { term: "Atomic mass", definition: "The weighted average mass of the naturally occurring isotopes of an element." },
      { term: "Atomic mass unit", definition: "A tiny mass unit used for atoms and subatomic particles, abbreviated amu." },
      { term: "Percent abundance", definition: "The percentage of atoms of an element that are a particular isotope." },
      { term: "Weighted average", definition: "An average in which more common values contribute more strongly." },
    ],
    notebookSummary: [
      "Isotopes have the same protons but different neutrons.",
      "Mass number changes when neutron count changes.",
      "Periodic-table atomic mass is a weighted average, not the mass number of one atom.",
      "Convert percent abundance to decimals before calculating average atomic mass.",
    ],
    workedExamples: [
      {
        title: "Average Atomic Mass From Two Isotopes",
        problem: "An element is 75.0% isotope A with mass 10.0 amu and 25.0% isotope B with mass 11.0 amu. Find its average atomic mass.",
        steps: [
          "Convert percentages to decimals: 75.0% = 0.750 and 25.0% = 0.250.",
          "Multiply each isotope mass by its fractional abundance.",
          "Add the contributions: (10.0 x 0.750) + (11.0 x 0.250).",
          "The answer should be closer to 10.0 amu because isotope A is more abundant.",
        ],
        answer: "10.25 amu.",
      },
      {
        title: "Finding Neutrons in an Isotope",
        problem: "How many neutrons are in chlorine-37? Chlorine has atomic number 17.",
        steps: [
          "Atomic number 17 means 17 protons.",
          "The isotope name chlorine-37 gives mass number 37.",
          "Neutrons = mass number - atomic number.",
        ],
        answer: "20 neutrons.",
      },
    ],
    practiceProblemIds: ["u1-p14", "u1-p15", "u1-p16"],
    summary:
      "Isotopes differ in neutron count, and periodic-table atomic masses are weighted averages based on natural abundance.",
  },
  {
    id: "lesson-1-6",
    unitId: "unit-1",
    lessonNumber: "1.6",
    title: "Ions and Atomic Accounting",
    status: "available",
    estimatedMinutes: 55,
    objectives: [
      "Distinguish neutral atoms, cations, and anions.",
      "Relate ion charge to protons and electrons.",
      "Calculate electrons from atomic number and charge.",
      "Use the atom builder to test proton, neutron, and electron combinations.",
    ],
    sections: [
      {
        id: "u1-l6-s1",
        heading: "How Ions Form",
        body: [
          "An ion is an atom or group of atoms with a net electric charge. In ordinary chemical changes, ions form when electrons are gained or lost. The number of protons in the nucleus stays the same, so the element identity does not change.",
          "A cation has a positive charge because it has fewer electrons than protons. An anion has a negative charge because it has more electrons than protons.",
        ],
      },
      {
        id: "u1-l6-s2",
        heading: "Charge as Particle Accounting",
        body: [
          "Net charge comes from comparing protons and electrons. Neutrons affect mass number but not charge. If protons and electrons are equal, the atom is neutral.",
          "For a simple ion, electrons can be found from atomic number and charge. A 2+ ion has lost two electrons, so electrons = protons - 2. A 1- ion has gained one electron, so electrons = protons + 1.",
        ],
        bullets: [
          "neutral atom: protons = electrons",
          "cation: protons > electrons",
          "anion: electrons > protons",
          "charge = protons - electrons",
        ],
      },
      {
        id: "u1-l6-s3",
        heading: "Using the Atom Builder",
        body: [
          "The interactive atom builder in the Tools view lets you adjust protons, neutrons, and electrons. Changing protons changes the element. Changing neutrons changes the isotope. Changing electrons changes the charge.",
          "Use it as a check on particle-counting problems: set the proton number first, add neutrons to match the mass number, then adjust electrons to match the charge.",
        ],
      },
    ],
    keyTerms: [
      { term: "Ion", definition: "An atom or group of atoms with a net electric charge." },
      { term: "Cation", definition: "A positively charged ion with fewer electrons than protons." },
      { term: "Anion", definition: "A negatively charged ion with more electrons than protons." },
      { term: "Charge", definition: "The net electric value found by comparing protons and electrons." },
      { term: "Atomic accounting", definition: "Tracking protons, neutrons, and electrons to identify an atom, isotope, or ion." },
    ],
    notebookSummary: [
      "Ions form by gaining or losing electrons.",
      "Changing electrons changes charge; changing protons changes element identity.",
      "Cations are positive; anions are negative.",
      "charge = protons - electrons.",
      "For particle problems, count protons first, then neutrons, then electrons.",
    ],
    workedExamples: [
      {
        title: "Counting Electrons in a Cation",
        problem: "How many electrons are in Mg2+? Magnesium has atomic number 12.",
        steps: [
          "Atomic number 12 means 12 protons.",
          "A 2+ charge means the ion has two fewer electrons than protons.",
          "Electrons = 12 - 2.",
        ],
        answer: "10 electrons.",
      },
      {
        title: "Finding Charge",
        problem: "An ion has 16 protons and 18 electrons. What is its charge?",
        steps: [
          "Use charge = protons - electrons.",
          "Substitute: 16 - 18 = -2.",
          "A negative charge means the ion is an anion.",
        ],
        answer: "2- charge.",
      },
    ],
    practiceProblemIds: ["u1-p17", "u1-p18", "u1-p19", "u1-p20"],
    summary:
      "Ions are explained by electron gain or loss, while element identity and isotope identity are tracked with protons and neutrons.",
  },
];

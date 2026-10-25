import type { Lesson } from "../types/course";

const foundationSummary = [
  "Chemistry connects observable matter to particle-level explanations.",
  "A useful answer in chemistry includes a number, a unit, and a reasonableness check.",
  "Calculations are strongest when units guide the setup from start to finish.",
];

export const unit0Lessons: Lesson[] = [
  {
    id: "lesson-0-1",
    unitId: "unit-0",
    lessonNumber: "0.1",
    title: "What Chemistry Studies",
    status: "available",
    estimatedMinutes: 35,
    objectives: [
      "Describe chemistry as the study of matter and the changes matter undergoes.",
      "Distinguish physical properties from chemical properties.",
      "Connect macroscopic observations to particle-level explanations.",
    ],
    sections: [
      {
        id: "u0-l1-s1",
        heading: "Chemistry as a Science of Matter",
        body: [
          "Chemistry is the study of matter, its properties, its composition, and the changes it undergoes. Matter includes the air in a room, the metal in a balance, the liquid in a beaker, and the substances inside living cells.",
          "A central habit in chemistry is moving between levels of description. A chemist observes color, temperature, mass, and volume at the macroscopic level, then explains those observations using atoms, ions, molecules, and energy changes at the particle level.",
        ],
      },
      {
        id: "u0-l1-s2",
        heading: "Physical and Chemical Change",
        body: [
          "A physical change alters the form, state, or appearance of a substance without changing its chemical identity. Melting ice, dissolving sugar, and cutting copper wire are physical changes.",
          "A chemical change produces one or more substances with new chemical identities. Rusting iron, burning methane, and cooking an egg are chemical changes because bonds are broken and formed as particles rearrange.",
        ],
      },
    ],
    keyTerms: [
      { term: "Matter", definition: "Anything that has mass and occupies space." },
      {
        term: "Physical property",
        definition: "A property that can be observed without changing the chemical identity of a substance.",
      },
      {
        term: "Chemical property",
        definition: "A property observed when a substance changes into a different substance.",
      },
    ],
    notebookSummary: foundationSummary,
    workedExamples: [
      {
        title: "Classifying a Change",
        problem: "Ice melts into liquid water. Is this a physical change or a chemical change?",
        steps: [
          "Identify the substance before the change: H2O in the solid state.",
          "Identify the substance after the change: H2O in the liquid state.",
          "Only the physical state changed; the chemical identity stayed the same.",
        ],
        answer: "Physical change.",
      },
    ],
    practiceProblemIds: ["u0-p1", "u0-p2"],
    summary:
      "Chemistry explains matter and change using careful observations, measurements, and particle-level models.",
  },
  {
    id: "lesson-0-2",
    unitId: "unit-0",
    lessonNumber: "0.2",
    title: "Measurement and SI Units",
    status: "available",
    estimatedMinutes: 50,
    objectives: [
      "Explain why every measurement requires both a numerical value and a unit.",
      "Identify common SI base units and chemistry-friendly metric units.",
      "Use metric prefixes to describe quantities across different scales.",
      "Distinguish base units from derived units used in laboratory measurements.",
      "Choose appropriate units for common chemistry measurements.",
    ],
    sections: [
      {
        id: "u0-l2-s1",
        heading: "Measurements Need Standards",
        body: [
          "A measurement is a comparison between an unknown quantity and an agreed-upon standard. The number tells how many of the standards are present, while the unit identifies the standard being used. The statement 24.5 is incomplete; 24.5 g communicates a mass because grams are the standard.",
          "Units are not decoration added after a calculation. They are part of the measurement itself. A value of 12.0 mL, 12.0 g, and 12.0 cm describe different physical quantities even though the numerical part is the same.",
        ],
      },
      {
        id: "u0-l2-s2",
        heading: "SI Units in Introductory Chemistry",
        body: [
          "The International System of Units, abbreviated SI, supplies a common measurement language for science. The SI base unit for length is the meter, for mass is the kilogram, for time is the second, for temperature is the kelvin, and for amount of substance is the mole.",
          "Introductory chemistry often uses convenient metric units related to SI base units. Mass may be recorded in grams instead of kilograms, small lengths in centimeters or millimeters, and liquid volume in milliliters or liters. These are practical choices that keep laboratory numbers readable.",
        ],
        bullets: [
          "Mass: kilogram (kg) in SI, gram (g) commonly in the laboratory.",
          "Length: meter (m), centimeter (cm), millimeter (mm), or nanometer (nm).",
          "Volume: liter (L) and milliliter (mL), with 1 mL equal to 1 cm^3.",
          "Temperature: kelvin (K) for equations, degrees Celsius for many laboratory readings.",
          "Amount of substance: mole (mol), introduced later as a counting unit for particles.",
        ],
      },
      {
        id: "u0-l2-s3",
        heading: "Metric Prefixes as Powers of Ten",
        body: [
          "Metric prefixes make the same base unit usable at very different scales. Each prefix represents a power of ten. Because the system is decimal, converting between metric units usually means multiplying or dividing by a power of ten.",
          "For example, milli means one-thousandth, so 1 mL equals 0.001 L. Centi means one-hundredth, so 1 cm equals 0.01 m. Kilo means one thousand, so 1 kg equals 1000 g. Memorizing the meaning of common prefixes is more useful than memorizing isolated conversion problems.",
        ],
        bullets: [
          "kilo (k) = 10^3",
          "centi (c) = 10^-2",
          "milli (m) = 10^-3",
          "micro (u) = 10^-6",
          "nano (n) = 10^-9",
        ],
      },
      {
        id: "u0-l2-s4",
        heading: "Base Units and Derived Units",
        body: [
          "A base unit measures one fundamental kind of quantity, such as length or time. A derived unit is built by combining units. Volume, area, speed, and density all use derived units because they depend on more than one measurement idea or on repeated dimensions.",
          "Chemistry uses derived units constantly. Density may be written as g/mL or g/cm^3 because it compares mass with volume. Energy may be expressed in joules, where a joule is itself built from mass, length, and time relationships. Recognizing derived units helps you understand what a calculation is actually comparing.",
        ],
      },
      {
        id: "u0-l2-s5",
        heading: "Choosing a Practical Unit",
        body: [
          "A good unit matches the scale of the object or sample. The mass of a tablet is more convenient in grams or milligrams than kilograms. The volume of a beaker sample is usually easier to read in milliliters than liters. Practical units reduce unnecessary zeros and make mistakes easier to notice.",
          "The unit chosen should also match the instrument. A graduated cylinder marked in milliliters should produce a volume in milliliters. A balance displaying grams should produce a mass in grams. Later calculations can convert the unit if a different form is required.",
        ],
      },
    ],
    keyTerms: [
      { term: "Measurement", definition: "A quantity described by both a number and a unit." },
      { term: "Unit", definition: "A defined standard used to express a measurement." },
      { term: "SI", definition: "The International System of Units, the standard unit system used in science." },
      { term: "Base unit", definition: "A unit used to measure a fundamental quantity such as length, time, or temperature." },
      {
        term: "Derived unit",
        definition: "A unit formed by combining base or other units, such as cm^3 or g/mL.",
      },
      { term: "Metric prefix", definition: "A prefix that scales a unit by a power of ten." },
    ],
    notebookSummary: [
      "A measurement is complete only when it includes a number and a unit.",
      "Common chemistry units include g, kg, m, cm, L, mL, K, degrees Celsius, and mol.",
      "Metric prefixes are powers of ten: kilo = 10^3, centi = 10^-2, milli = 10^-3, micro = 10^-6, nano = 10^-9.",
      "Derived units combine units; density in g/mL combines mass and volume.",
      "Choose units that match the sample size and measuring instrument.",
    ],
    workedExamples: [
      {
        title: "Reading a Metric Prefix",
        problem: "What does 355 mL mean in liters?",
        steps: [
          "Identify the prefix: milli means 10^-3.",
          "Write the relationship: 1 mL = 0.001 L.",
          "Multiply 355 by 0.001 to express the same volume in liters.",
        ],
        answer: "355 mL = 0.355 L.",
      },
      {
        title: "Choosing an Appropriate Unit",
        problem: "Which unit is more practical for the volume of a small test-tube sample: L or mL?",
        steps: [
          "A small test-tube sample is much less than one liter.",
          "Milliliters give a convenient number for small liquid volumes.",
          "The unit should match the scale of the measurement.",
        ],
        answer: "mL is more practical.",
      },
      {
        title: "Recognizing a Derived Unit",
        problem: "Explain why g/mL is a derived unit.",
        steps: [
          "Identify the two units present: grams measure mass and milliliters measure volume.",
          "The slash means the unit compares mass per volume.",
          "Because it combines measurements, it is derived rather than base.",
        ],
        answer: "g/mL is a derived unit because it combines mass and volume.",
      },
    ],
    practiceProblemIds: ["u0-p3", "u0-p4", "u0-p5"],
    summary:
      "Measurement is the quantitative language of chemistry. SI units, metric prefixes, and derived units allow chemists to report observations clearly and compare results reliably.",
  },
  {
    id: "lesson-0-3",
    unitId: "unit-0",
    lessonNumber: "0.3",
    title: "Scientific Notation and Significant Figures",
    status: "available",
    estimatedMinutes: 45,
    objectives: [
      "Write very large or very small quantities in scientific notation.",
      "Count significant figures in measured values.",
      "Explain how significant figures communicate measurement precision.",
      "Round calculated results to a reasonable number of significant figures.",
    ],
    sections: [
      {
        id: "u0-l3-s1",
        heading: "Scientific Notation",
        body: [
          "Scientific notation writes a number as a coefficient between 1 and 10 multiplied by a power of ten. The format is especially useful in chemistry because atoms are extremely small while samples contain enormous numbers of particles.",
          "For example, 0.000602 can be written as 6.02 x 10^-4. The power of ten records how many places the decimal point has moved.",
        ],
      },
      {
        id: "u0-l3-s2",
        heading: "Significant Figures",
        body: [
          "Significant figures are the digits in a measured value that carry meaning. They include all certain digits plus one estimated digit. A measurement reported as 12.14 mL is more precise than 12.1 mL because it records a smaller interval.",
          "Leading zeros are not significant because they only locate the decimal point. Captive zeros between nonzero digits are significant. Final zeros after a decimal point are significant because they show measured precision.",
        ],
      },
    ],
    keyTerms: [
      {
        term: "Scientific notation",
        definition: "A way to express a number as a coefficient times a power of ten.",
      },
      {
        term: "Significant figures",
        definition: "Digits in a measured value that reflect the precision of the measurement.",
      },
      { term: "Precision", definition: "The closeness of repeated measurements to one another." },
    ],
    notebookSummary: [
      "Scientific notation has the form coefficient x 10^power.",
      "Significant figures communicate measurement precision.",
      "Leading zeros are not significant; captive zeros are significant; trailing decimal zeros are significant.",
    ],
    workedExamples: [
      {
        title: "Counting Significant Figures",
        problem: "How many significant figures are in 0.003040?",
        steps: [
          "Ignore leading zeros before the 3.",
          "Count 3 and 4 because they are nonzero digits.",
          "Count the zero between 3 and 4 and the final zero after the decimal because both are significant.",
        ],
        answer: "4 significant figures.",
      },
    ],
    practiceProblemIds: ["u0-p6", "u0-p7"],
    summary:
      "Scientific notation handles scale, while significant figures communicate the precision of measured values.",
  },
  {
    id: "lesson-0-4",
    unitId: "unit-0",
    lessonNumber: "0.4",
    title: "Dimensional Analysis",
    status: "available",
    estimatedMinutes: 55,
    objectives: [
      "Define conversion factors as ratios of equivalent quantities.",
      "Arrange conversion factors so unwanted units cancel.",
      "Solve one-step and multi-step unit conversion problems.",
      "Use exact conversion relationships without limiting significant figures.",
      "Evaluate an answer by checking its final unit and approximate magnitude.",
    ],
    sections: [
      {
        id: "u0-l4-s1",
        heading: "The Main Idea",
        body: [
          "Dimensional analysis is a problem-solving method that uses units to organize a calculation. Instead of starting with a formula, you start with the given measurement and multiply by conversion factors until the desired unit remains.",
          "The method works because units behave like algebraic factors. If the same unit appears in the numerator and denominator, it cancels. When all unwanted units cancel and the requested unit remains, the setup is usually on the right path.",
        ],
      },
      {
        id: "u0-l4-s2",
        heading: "Conversion Factors",
        body: [
          "A conversion factor is a ratio made from two equivalent quantities. For example, 1 L and 1000 mL describe the same volume, so both 1 L / 1000 mL and 1000 mL / 1 L are valid conversion factors.",
          "Because the numerator and denominator are equivalent, a conversion factor has a value of 1. Multiplying by it changes the unit used to describe the quantity, but it does not change the physical amount.",
        ],
      },
      {
        id: "u0-l4-s3",
        heading: "Setting Up Unit Cancellation",
        body: [
          "The most important decision is where to place each unit. Put the unit you want to remove on the opposite side of the conversion factor from where it appears in the given measurement. If the given value is in milliliters, place milliliters in the denominator of the conversion factor.",
          "Do not choose the arrangement by guessing whether to multiply or divide. Choose the arrangement by unit cancellation. The arithmetic follows from the unit setup.",
        ],
        bullets: [
          "Write the given value with its unit.",
          "Choose a conversion factor that contains the starting unit and the desired unit.",
          "Place the starting unit so it cancels.",
          "Multiply across numerators and divide by denominators.",
          "Check that the remaining unit answers the question.",
        ],
      },
      {
        id: "u0-l4-s4",
        heading: "Multi-Step Conversions",
        body: [
          "Some conversions require more than one factor. For example, converting kilometers to centimeters can be done through meters: km to m, then m to cm. The same principle applies in each step. Every intermediate unit should cancel until only the final requested unit remains.",
          "Writing the full chain before calculating reduces arithmetic errors. It also lets you inspect the setup visually. If a unit does not cancel, the conversion factor is likely upside down or the wrong relationship has been chosen.",
        ],
      },
      {
        id: "u0-l4-s5",
        heading: "Exact Relationships and Measured Values",
        body: [
          "Many unit relationships are exact by definition. For example, 1 m = 100 cm and 1 L = 1000 mL are exact conversion relationships. Exact numbers do not limit the significant figures in the final answer.",
          "Measured values do carry uncertainty and usually determine the appropriate number of significant figures. In an introductory course, focus first on the unit setup, then apply rounding rules when the course expects them.",
        ],
      },
      {
        id: "u0-l4-s6",
        heading: "Reasonableness Checks",
        body: [
          "A correct unit is necessary but not enough. The final number should also make sense. Converting from kilograms to grams should make the numerical value larger because grams are smaller units. Converting from milliliters to liters should make the numerical value smaller because liters are larger units.",
          "Reasonableness checks catch common inverted-factor mistakes. If a beaker contains 250 mL, an answer of 250,000 L is not physically reasonable even if it came from typed arithmetic.",
        ],
      },
    ],
    keyTerms: [
      {
        term: "Dimensional analysis",
        definition: "A calculation method that uses unit cancellation to convert or relate measured quantities.",
      },
      {
        term: "Conversion factor",
        definition: "A ratio of equivalent quantities used to convert from one unit to another.",
      },
      {
        term: "Exact number",
        definition: "A counted value or defined relationship that has no measurement uncertainty.",
      },
      {
        term: "Unit cancellation",
        definition: "The algebraic removal of the same unit from numerator and denominator positions.",
      },
    ],
    notebookSummary: [
      "Dimensional analysis starts with the given value and lets units guide the calculation.",
      "A conversion factor is a ratio of equivalent quantities, such as 1000 mL / 1 L.",
      "Arrange factors so unwanted units cancel and the requested unit remains.",
      "Defined metric conversions are exact and do not limit significant figures.",
      "Always check both the final unit and whether the magnitude is reasonable.",
    ],
    workedExamples: [
      {
        title: "Kilograms to Grams",
        problem: "Convert 0.00450 kg to grams.",
        steps: [
          "Write the given value: 0.00450 kg.",
          "Use the exact relationship 1 kg = 1000 g.",
          "Place kg in the denominator so it cancels: 0.00450 kg x (1000 g / 1 kg).",
          "Cancel kg and multiply 0.00450 by 1000.",
          "Because grams are smaller than kilograms, the numerical value should become larger.",
        ],
        answer: "4.50 g.",
      },
      {
        title: "Milliliters to Liters",
        problem: "Convert 355 mL to liters.",
        steps: [
          "Write the given value: 355 mL.",
          "Use the exact relationship 1000 mL = 1 L.",
          "Place mL in the denominator: 355 mL x (1 L / 1000 mL).",
          "Cancel mL and divide by 1000.",
          "The answer should be less than 355 because liters are larger than milliliters.",
        ],
        answer: "0.355 L.",
      },
      {
        title: "A Two-Step Metric Conversion",
        problem: "Convert 2.35 km to centimeters.",
        steps: [
          "Use 1 km = 1000 m and 1 m = 100 cm.",
          "Set up the chain: 2.35 km x (1000 m / 1 km) x (100 cm / 1 m).",
          "Cancel km in the first factor and m in the second factor.",
          "Multiply 2.35 x 1000 x 100.",
        ],
        answer: "235,000 cm, or 2.35 x 10^5 cm.",
      },
    ],
    practiceProblemIds: ["u0-p8", "u0-p9", "u0-p10", "u0-p11"],
    summary:
      "Dimensional analysis is a reliable calculation framework because units show how to move from a given measurement to the requested quantity.",
  },
  {
    id: "lesson-0-5",
    unitId: "unit-0",
    lessonNumber: "0.5",
    title: "Density and Derived Units",
    status: "available",
    estimatedMinutes: 55,
    objectives: [
      "Define density as mass per unit volume.",
      "Calculate density from measured mass and volume.",
      "Rearrange the density equation to solve for mass or volume.",
      "Interpret density as an intensive physical property.",
      "Use density as a conversion factor between mass and volume.",
      "Explain why density units are derived units.",
    ],
    sections: [
      {
        id: "u0-l5-s1",
        heading: "What Density Measures",
        body: [
          "Density describes how much mass is contained in a given volume. It is not simply heaviness. A small lead sinker may have less total mass than a large foam block, but lead is denser because a given volume of lead contains much more mass.",
          "Density is useful because it connects two measurements students often make in the laboratory: mass and volume. Once those measurements are known, density can help identify a substance or compare materials.",
        ],
      },
      {
        id: "u0-l5-s2",
        heading: "The Density Equation",
        body: [
          "Density is calculated using d = m / V, where d is density, m is mass, and V is volume. The equation says density is mass per unit volume. If mass is measured in grams and volume is measured in milliliters, density is reported in g/mL.",
          "For solids, volume is often measured in cubic centimeters, so density may be written in g/cm^3. Since 1 mL equals 1 cm^3, g/mL and g/cm^3 have the same size, though each unit tends to be used in different laboratory contexts.",
        ],
      },
      {
        id: "u0-l5-s3",
        heading: "Rearranging for Mass or Volume",
        body: [
          "The density equation can be rearranged depending on the unknown quantity. If density and volume are known, mass is m = d x V. If mass and density are known, volume is V = m / d.",
          "Before substituting values, identify the unknown and choose the appropriate form of the equation. This prevents a common error: dividing when the physical relationship requires multiplication, or multiplying when volume should be found by division.",
        ],
        bullets: [
          "Density: d = m / V",
          "Mass: m = d x V",
          "Volume: V = m / d",
        ],
      },
      {
        id: "u0-l5-s4",
        heading: "Density as an Intensive Property",
        body: [
          "Density is an intensive property, meaning it does not depend on the amount of sample. A small piece of pure aluminum and a large block of pure aluminum have the same density at the same temperature, even though their masses and volumes differ.",
          "Mass and volume are extensive properties because they depend on sample size. Density stays constant for a uniform substance because mass and volume increase together in the same proportion.",
        ],
      },
      {
        id: "u0-l5-s5",
        heading: "Density Units Are Derived Units",
        body: [
          "Density units are derived because they combine a mass unit with a volume unit. A value such as 2.70 g/cm^3 means 2.70 grams per 1 cubic centimeter. The slash is not just notation; it communicates a ratio.",
          "The unit also tells you how density can be used in dimensional analysis. A density of 2.70 g/cm^3 can be written as 2.70 g / 1 cm^3 or as 1 cm^3 / 2.70 g, depending on which unit needs to cancel.",
        ],
      },
      {
        id: "u0-l5-s6",
        heading: "Using Density as a Conversion Factor",
        body: [
          "Density can convert between mass and volume for a specific substance. If you know a liquid has density 0.789 g/mL, then each milliliter has a mass of 0.789 g. Multiplying volume by density gives mass. Dividing mass by density gives volume.",
          "This only works when the density belongs to the same substance under the same relevant conditions. Density can change with temperature, especially for gases and some liquids, so the context of the measurement matters.",
        ],
      },
    ],
    keyTerms: [
      {
        term: "Density",
        definition: "Mass per unit volume, commonly expressed as g/mL or g/cm^3.",
      },
      {
        term: "Intensive property",
        definition: "A property that does not depend on the amount of sample present.",
      },
      {
        term: "Extensive property",
        definition: "A property that depends on the amount of sample present, such as mass or volume.",
      },
      {
        term: "Derived unit",
        definition: "A unit formed from a combination of other units.",
      },
    ],
    notebookSummary: [
      "Density compares mass to volume: d = m / V.",
      "Rearranged forms: m = d x V and V = m / d.",
      "Common density units include g/mL for liquids and g/cm^3 for solids.",
      "Density is intensive; mass and volume are extensive.",
      "A density value can be used as a conversion factor between mass and volume for the same substance.",
    ],
    workedExamples: [
      {
        title: "Calculating Density",
        problem: "A sample has a mass of 24.5 g and a volume of 7.10 mL. Calculate its density.",
        steps: [
          "Identify the known values: m = 24.5 g and V = 7.10 mL.",
          "Use d = m / V.",
          "Substitute: d = 24.5 g / 7.10 mL.",
          "Divide and keep the combined unit g/mL.",
        ],
        answer: "3.45 g/mL.",
      },
      {
        title: "Solving for Mass",
        problem: "What mass has a 12.0 mL sample with density 1.25 g/mL?",
        steps: [
          "Identify the known values: d = 1.25 g/mL and V = 12.0 mL.",
          "Rearrange the density equation to m = d x V.",
          "Multiply: 1.25 g/mL x 12.0 mL.",
          "Cancel mL, leaving grams.",
        ],
        answer: "15.0 g.",
      },
      {
        title: "Solving for Volume",
        problem: "A metal sample has mass 54.0 g and density 2.70 g/cm^3. What is its volume?",
        steps: [
          "Identify the known values: m = 54.0 g and d = 2.70 g/cm^3.",
          "Rearrange the density equation to V = m / d.",
          "Substitute: V = 54.0 g / 2.70 g/cm^3.",
          "The gram unit cancels, leaving cm^3.",
        ],
        answer: "20.0 cm^3.",
      },
    ],
    practiceProblemIds: ["u0-p12", "u0-p13", "u0-p14", "u0-p15"],
    summary:
      "Density connects mass and volume, functions as an identifying physical property, and serves as a conversion factor in chemical calculations.",
  },
  {
    id: "lesson-0-6",
    unitId: "unit-0",
    lessonNumber: "0.6",
    title: "Temperature and Unit Conversions",
    status: "available",
    estimatedMinutes: 40,
    objectives: [
      "Convert between degrees Celsius and kelvin.",
      "Explain why kelvin is used in many chemistry equations.",
      "Recognize temperature as a measure related to particle motion.",
    ],
    sections: [
      {
        id: "u0-l6-s1",
        heading: "Celsius and Kelvin",
        body: [
          "Celsius is common in laboratory observations, while kelvin is the SI temperature unit. The size of one Celsius degree and one kelvin is the same, but the scales have different zero points.",
          "The conversion is K = degrees Celsius + 273.15. Kelvin values are used in gas laws and thermodynamic relationships because the kelvin scale begins at absolute zero.",
        ],
      },
    ],
    keyTerms: [
      { term: "Kelvin", definition: "The SI unit of temperature." },
      {
        term: "Absolute zero",
        definition: "The theoretical temperature at which particle motion is minimized.",
      },
    ],
    notebookSummary: ["K = degrees Celsius + 273.15.", "degrees Celsius = K - 273.15."],
    workedExamples: [
      {
        title: "Celsius to Kelvin",
        problem: "Convert 23.5 degrees Celsius to kelvin.",
        steps: ["Use K = degrees Celsius + 273.15.", "Add 23.5 + 273.15."],
        answer: "296.65 K.",
      },
    ],
    practiceProblemIds: ["u0-p16", "u0-p17"],
    summary:
      "Temperature conversions between Celsius and kelvin require adding or subtracting 273.15.",
  },
  {
    id: "lesson-0-7",
    unitId: "unit-0",
    lessonNumber: "0.7",
    title: "Accuracy, Precision, and Percent Error",
    status: "available",
    estimatedMinutes: 45,
    objectives: [
      "Distinguish accuracy from precision.",
      "Calculate percent error.",
      "Interpret measurement quality from repeated trials.",
    ],
    sections: [
      {
        id: "u0-l7-s1",
        heading: "Accuracy and Precision",
        body: [
          "Accuracy describes closeness to an accepted or true value. Precision describes how closely repeated measurements agree with one another. A set of measurements can be precise without being accurate if the same systematic error occurs each time.",
        ],
      },
      {
        id: "u0-l7-s2",
        heading: "Percent Error",
        body: [
          "Percent error compares an experimental value to an accepted value. The calculation uses the absolute difference between experimental and accepted values, divided by the accepted value, then multiplied by 100 percent.",
        ],
      },
    ],
    keyTerms: [
      { term: "Accuracy", definition: "Closeness of a measurement to an accepted value." },
      { term: "Precision", definition: "Closeness of repeated measurements to each other." },
      {
        term: "Percent error",
        definition: "A percent comparison between an experimental value and an accepted value.",
      },
    ],
    notebookSummary: [
      "Accuracy asks: close to the accepted value?",
      "Precision asks: close to each other?",
      "Percent error = |experimental - accepted| / accepted x 100%.",
    ],
    workedExamples: [
      {
        title: "Percent Error",
        problem:
          "A student measures aluminum density as 2.62 g/cm^3. The accepted value is 2.70 g/cm^3. Calculate percent error.",
        steps: [
          "Subtract: 2.62 - 2.70 = -0.08.",
          "Use the absolute value: 0.08.",
          "Divide by 2.70 and multiply by 100%.",
        ],
        answer: "2.96%.",
      },
    ],
    practiceProblemIds: ["u0-p18", "u0-p19", "u0-p20"],
    summary:
      "Accuracy, precision, and percent error help evaluate the quality of experimental measurements.",
  },
];

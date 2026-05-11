import type { Lesson } from "../types/course";

const sharedSummary = [
  "Always record a number with its unit.",
  "Use conversion factors as equal ratios that cancel unwanted units.",
  "Check whether the final unit and magnitude are reasonable before accepting an answer.",
];

export const unit0Lessons: Lesson[] = [
  {
    id: "lesson-0-1",
    unitId: "unit-0",
    lessonNumber: "0.1",
    title: "What Chemistry Studies",
    objectives: [
      "Describe chemistry as the study of matter and change.",
      "Distinguish physical properties from chemical properties.",
      "Connect macroscopic observations to particle-level explanations.",
    ],
    sections: [
      {
        heading: "Chemistry as a Way of Explaining Matter",
        body: "Chemistry studies matter, its properties, and the changes it undergoes. A chemist moves between what can be observed directly, such as color or temperature, and particle-level models that explain why those observations occur.",
      },
      {
        heading: "Physical and Chemical Change",
        body: "A physical change alters form or state without changing chemical identity. A chemical change produces substances with new identities, often signaled by energy changes, color changes, gas formation, or precipitates.",
      },
    ],
    keyTerms: [
      { term: "Matter", definition: "Anything that has mass and occupies space." },
      {
        term: "Chemical property",
        definition: "A property observed when a substance changes into a different substance.",
      },
    ],
    notebookSummary: sharedSummary,
    workedExamples: [
      {
        title: "Classifying a Change",
        problem: "Ice melts into liquid water. Is this physical or chemical?",
        steps: [
          "Identify the substance before the change: H2O.",
          "Identify the substance after the change: still H2O.",
          "Only the physical state changed.",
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
    objectives: [
      "Explain why measurements require both numbers and units.",
      "Identify base SI units used in introductory chemistry.",
      "Use metric prefixes to compare quantities across scales.",
      "Recognize derived units such as volume and density.",
    ],
    sections: [
      {
        heading: "Measurements Need Units",
        body: "A measurement is a comparison against a standard. The number tells how many standards are present; the unit tells which standard was used. Writing 24.5 is incomplete, while 24.5 g communicates a mass.",
      },
      {
        heading: "SI Units in Chemistry",
        body: "General chemistry commonly uses kilograms or grams for mass, meters or centimeters for length, liters or milliliters for volume, kelvin and degrees Celsius for temperature, and seconds for time. SI units make calculations portable and reduce ambiguity.",
      },
      {
        heading: "Metric Prefixes",
        body: "Prefixes scale a base unit by powers of ten. Kilo means 10^3, centi means 10^-2, milli means 10^-3, and micro means 10^-6. This structure makes metric conversions algebraic instead of memorized case by case.",
      },
    ],
    keyTerms: [
      { term: "Unit", definition: "A defined standard used to express a measurement." },
      { term: "SI unit", definition: "A unit from the International System of Units." },
      {
        term: "Derived unit",
        definition: "A unit built from combinations of other units, such as g/mL.",
      },
    ],
    notebookSummary: [
      "Measurement = number + unit.",
      "Common chemistry units include g, mL, L, cm, K, and degrees Celsius.",
      "Metric prefixes are powers of ten and support clean conversions.",
    ],
    workedExamples: [
      {
        title: "Reading a Metric Prefix",
        problem: "What does 355 mL mean in liters?",
        steps: ["Milli means 10^-3.", "1 mL = 0.001 L.", "355 mL = 355 x 0.001 L."],
        answer: "0.355 L",
      },
      {
        title: "Choosing a Unit",
        problem: "Which unit is more practical for the volume of a test tube sample: L or mL?",
        steps: [
          "A test tube sample is usually much smaller than one liter.",
          "Milliliters describe small liquid volumes with convenient numbers.",
        ],
        answer: "mL",
      },
    ],
    practiceProblemIds: ["u0-p3", "u0-p4", "u0-p5"],
    summary:
      "Units carry the meaning of a measurement. SI and metric units give chemistry a consistent quantitative language.",
  },
  {
    id: "lesson-0-3",
    unitId: "unit-0",
    lessonNumber: "0.3",
    title: "Scientific Notation and Significant Figures",
    objectives: [
      "Write very large or small quantities in scientific notation.",
      "Count significant figures in measured values.",
      "Explain how significant figures communicate measurement precision.",
    ],
    sections: [
      {
        heading: "Scientific Notation",
        body: "Scientific notation writes a number as a coefficient between 1 and 10 multiplied by a power of ten. It keeps very small and very large measurements readable.",
      },
      {
        heading: "Significant Figures",
        body: "Significant figures are the digits in a measured value that carry meaning. They include all certain digits plus one estimated digit.",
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
    ],
    notebookSummary: sharedSummary,
    workedExamples: [
      {
        title: "Counting Significant Figures",
        problem: "How many significant figures are in 0.003040?",
        steps: [
          "Leading zeros are not significant.",
          "Zeros between or after nonzero digits to the right of a decimal are significant.",
        ],
        answer: "4 significant figures.",
      },
    ],
    practiceProblemIds: ["u0-p6", "u0-p7"],
    summary:
      "Scientific notation handles scale; significant figures communicate how precise a measurement is.",
  },
  {
    id: "lesson-0-4",
    unitId: "unit-0",
    lessonNumber: "0.4",
    title: "Dimensional Analysis",
    objectives: [
      "Use conversion factors to change units.",
      "Arrange ratios so unwanted units cancel.",
      "Solve multi-step unit conversion problems.",
      "Evaluate answers by checking units and magnitude.",
    ],
    sections: [
      {
        heading: "Conversion Factors",
        body: "A conversion factor is a ratio made from two equivalent quantities. Because the numerator and denominator are equal in value, multiplying by the ratio changes the unit without changing the actual amount.",
      },
      {
        heading: "Unit Cancellation",
        body: "Dimensional analysis treats units like algebraic factors. Put the unit you want to remove on the opposite side of the conversion factor so it cancels, leaving the desired unit.",
      },
      {
        heading: "Reasonableness Checks",
        body: "After calculating, ask whether the answer should be larger or smaller than the starting value. Converting kilograms to grams should produce a larger number because grams are smaller units.",
      },
    ],
    keyTerms: [
      {
        term: "Conversion factor",
        definition: "A ratio of equivalent measurements used to convert from one unit to another.",
      },
      {
        term: "Dimensional analysis",
        definition: "A problem-solving method that uses unit cancellation to guide calculations.",
      },
    ],
    notebookSummary: [
      "Start with the given value.",
      "Multiply by conversion factors that cancel unwanted units.",
      "The final unit should match the question.",
      "Check whether the size of the answer makes sense.",
    ],
    workedExamples: [
      {
        title: "Kilograms to Grams",
        problem: "Convert 0.00450 kg to grams.",
        steps: [
          "Use 1 kg = 1000 g.",
          "Set up 0.00450 kg x (1000 g / 1 kg).",
          "Cancel kg and multiply.",
        ],
        answer: "4.50 g",
      },
      {
        title: "Milliliters to Liters",
        problem: "Convert 355 mL to liters.",
        steps: [
          "Use 1000 mL = 1 L.",
          "Set up 355 mL x (1 L / 1000 mL).",
          "Cancel mL and divide by 1000.",
        ],
        answer: "0.355 L",
      },
    ],
    practiceProblemIds: ["u0-p8", "u0-p9", "u0-p10", "u0-p11"],
    summary:
      "Dimensional analysis is a reliable calculation framework because the units themselves show the path through a problem.",
  },
  {
    id: "lesson-0-5",
    unitId: "unit-0",
    lessonNumber: "0.5",
    title: "Density and Derived Units",
    objectives: [
      "Define density as mass per unit volume.",
      "Calculate density, mass, or volume from the other two quantities.",
      "Use derived units such as g/mL and g/cm3.",
      "Interpret density as an intensive physical property.",
    ],
    sections: [
      {
        heading: "What Density Means",
        body: "Density compares how much mass is packed into a given volume. A small object can have a high density if it contains a large amount of mass in a small space.",
      },
      {
        heading: "The Density Equation",
        body: "Density is calculated with d = m / V. In laboratory settings, density often uses g/mL for liquids and g/cm3 for solids. Because density combines mass and volume, it is a derived unit.",
      },
      {
        heading: "Using Density as a Conversion Factor",
        body: "A density such as 2.70 g/mL can be written as 2.70 g / 1 mL or 1 mL / 2.70 g. Choose the form that cancels the unit you need to remove.",
      },
    ],
    keyTerms: [
      {
        term: "Density",
        definition: "Mass per unit volume, commonly expressed as g/mL or g/cm3.",
      },
      {
        term: "Intensive property",
        definition: "A property that does not depend on sample size.",
      },
    ],
    notebookSummary: [
      "Density formula: d = m / V.",
      "Mass formula: m = d x V.",
      "Volume formula: V = m / d.",
      "Density units combine mass and volume units.",
    ],
    workedExamples: [
      {
        title: "Calculating Density",
        problem: "A sample has a mass of 24.5 g and a volume of 7.10 mL. Calculate density.",
        steps: [
          "Write d = m / V.",
          "Substitute d = 24.5 g / 7.10 mL.",
          "Divide and keep the appropriate unit.",
        ],
        answer: "3.45 g/mL",
      },
      {
        title: "Solving for Mass",
        problem: "What mass has a 12.0 mL sample with density 1.25 g/mL?",
        steps: ["Rearrange to m = d x V.", "Multiply 1.25 g/mL x 12.0 mL.", "Cancel mL."],
        answer: "15.0 g",
      },
    ],
    practiceProblemIds: ["u0-p12", "u0-p13", "u0-p14", "u0-p15"],
    summary:
      "Density connects mass and volume and can be used as both a property and a conversion factor.",
  },
  {
    id: "lesson-0-6",
    unitId: "unit-0",
    lessonNumber: "0.6",
    title: "Temperature and Unit Conversions",
    objectives: [
      "Convert between degrees Celsius and kelvin.",
      "Explain why kelvin is used in many chemistry equations.",
      "Recognize temperature as a measure related to particle motion.",
    ],
    sections: [
      {
        heading: "Celsius and Kelvin",
        body: "Celsius is common in laboratory observations, while kelvin is the SI temperature unit. The size of one Celsius degree and one kelvin is the same, but the scales have different zero points.",
      },
    ],
    keyTerms: [
      { term: "Kelvin", definition: "The SI unit of temperature." },
      {
        term: "Absolute zero",
        definition: "The theoretical temperature at which particle motion is minimized.",
      },
    ],
    notebookSummary: ["K = degrees Celsius + 273.15", "degrees Celsius = K - 273.15"],
    workedExamples: [
      {
        title: "Celsius to Kelvin",
        problem: "Convert 23.5 degrees Celsius to kelvin.",
        steps: ["Use K = degrees Celsius + 273.15.", "Add 23.5 + 273.15."],
        answer: "296.65 K",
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
    objectives: [
      "Distinguish accuracy from precision.",
      "Calculate percent error.",
      "Interpret measurement quality from repeated trials.",
    ],
    sections: [
      {
        heading: "Accuracy and Precision",
        body: "Accuracy describes closeness to an accepted or true value. Precision describes how closely repeated measurements agree with one another.",
      },
      {
        heading: "Percent Error",
        body: "Percent error compares an experimental value to an accepted value: absolute value of experimental minus accepted, divided by accepted, multiplied by 100 percent.",
      },
    ],
    keyTerms: [
      { term: "Accuracy", definition: "Closeness of a measurement to an accepted value." },
      { term: "Precision", definition: "Closeness of repeated measurements to each other." },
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
          "A student measures aluminum density as 2.62 g/cm3. The accepted value is 2.70 g/cm3. Calculate percent error.",
        steps: [
          "Subtract: 2.62 - 2.70 = -0.08.",
          "Use absolute value: 0.08.",
          "Divide by 2.70 and multiply by 100%.",
        ],
        answer: "2.96%",
      },
    ],
    practiceProblemIds: ["u0-p18", "u0-p19", "u0-p20"],
    summary:
      "Accuracy, precision, and percent error help evaluate the quality of experimental measurements.",
  },
];

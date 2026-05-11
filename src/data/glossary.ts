import type { GlossaryTerm } from "../types/course";

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: "matter",
    term: "matter",
    definition: "Anything that has mass and occupies space.",
    tags: ["foundations"],
  },
  {
    id: "mass",
    term: "mass",
    definition: "A measure of the amount of matter in a sample.",
    tags: ["measurement"],
  },
  {
    id: "volume",
    term: "volume",
    definition: "The amount of space occupied by matter.",
    tags: ["measurement"],
  },
  {
    id: "density",
    term: "density",
    definition: "Mass per unit volume, commonly measured in g/mL or g/cm3.",
    tags: ["measurement", "derived units"],
  },
  {
    id: "unit",
    term: "unit",
    definition: "A defined standard used to express a measurement.",
    tags: ["measurement"],
  },
  {
    id: "si-unit",
    term: "SI unit",
    definition: "A unit from the International System of Units.",
    tags: ["measurement"],
  },
  {
    id: "derived-unit",
    term: "derived unit",
    definition: "A unit formed by combining other units.",
    tags: ["measurement"],
  },
  {
    id: "conversion-factor",
    term: "conversion factor",
    definition: "A ratio of equivalent quantities used to convert units.",
    tags: ["dimensional analysis"],
  },
  {
    id: "dimensional-analysis",
    term: "dimensional analysis",
    definition: "A calculation method that uses unit cancellation to solve problems.",
    tags: ["problem solving"],
  },
  {
    id: "accuracy",
    term: "accuracy",
    definition: "Closeness of a measurement to an accepted value.",
    tags: ["measurement quality"],
  },
  {
    id: "precision",
    term: "precision",
    definition: "Closeness of repeated measurements to one another.",
    tags: ["measurement quality"],
  },
  {
    id: "significant-figures",
    term: "significant figures",
    definition: "Digits in a measured value that communicate measurement precision.",
    tags: ["measurement quality"],
  },
  {
    id: "scientific-notation",
    term: "scientific notation",
    definition: "A format that writes numbers as a coefficient multiplied by a power of ten.",
    tags: ["math"],
  },
  {
    id: "physical-property",
    term: "physical property",
    definition: "A property observed without changing a substance into a different substance.",
    tags: ["properties"],
  },
  {
    id: "chemical-property",
    term: "chemical property",
    definition: "A property observed when a substance can form a different substance.",
    tags: ["properties"],
  },
];

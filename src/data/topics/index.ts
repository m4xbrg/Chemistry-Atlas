// Aggregator — the one place the app imports lesson content from.
// Each module lives in its own file (./<slug>.ts) exporting `topic: Topic`.
// Order here is the canonical curriculum order.

import type { Topic } from "./types";

import { topic as matterMeasurement } from "./matter-measurement";
import { topic as atomsIsotopes } from "./atoms-isotopes";
import { topic as electronicStructure } from "./electronic-structure";
import { topic as periodicTrends } from "./periodic-trends";
import { topic as chemicalBonding } from "./chemical-bonding";
import { topic as molecularShapes } from "./molecular-shapes";
import { topic as nomenclature } from "./nomenclature";
import { topic as stoichiometry } from "./stoichiometry";
import { topic as reactionsInSolution } from "./reactions-in-solution";
import { topic as gases } from "./gases";
import { topic as thermochemistry } from "./thermochemistry";

export type { Topic, LessonSection, QuizQuestion, WorkedExample } from "./types";

export const topics: Topic[] = [
  matterMeasurement,
  atomsIsotopes,
  electronicStructure,
  periodicTrends,
  chemicalBonding,
  molecularShapes,
  nomenclature,
  stoichiometry,
  reactionsInSolution,
  gases,
  thermochemistry,
];

export const topicBySlug = (slug: string): Topic | undefined =>
  topics.find((t) => t.slug === slug);

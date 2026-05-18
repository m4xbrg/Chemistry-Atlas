import type { ElementCategory } from "@/data/elements";

export const categoryMeta: Record<
  ElementCategory,
  { label: string; color: string; tw: string }
> = {
  "alkali-metal": { label: "Alkali Metal", color: "#ff6b6b", tw: "cat-alkali" },
  "alkaline-earth-metal": { label: "Alkaline Earth", color: "#ffa94d", tw: "cat-alkaline" },
  "transition-metal": { label: "Transition Metal", color: "#4dabf7", tw: "cat-transition" },
  "post-transition-metal": { label: "Post-transition", color: "#63e6be", tw: "cat-posttransition" },
  metalloid: { label: "Metalloid", color: "#a78bfa", tw: "cat-metalloid" },
  "reactive-nonmetal": { label: "Reactive Nonmetal", color: "#00d4ff", tw: "cat-nonmetal" },
  "noble-gas": { label: "Noble Gas", color: "#f783ac", tw: "cat-noble" },
  lanthanide: { label: "Lanthanide", color: "#ffd43b", tw: "cat-lanthanide" },
  actinide: { label: "Actinide", color: "#ff922b", tw: "cat-actinide" },
  unknown: { label: "Unknown", color: "#6b7280", tw: "cat-unknown" },
};

export const allCategories = Object.keys(categoryMeta) as ElementCategory[];

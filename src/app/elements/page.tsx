import type { Metadata } from "next";
import { ElementsExplorer } from "@/components/ElementsExplorer";

export const metadata: Metadata = {
  title: "Element Explorer — Chemistry Atlas",
  description: "Browse, search and filter all 118 chemical elements.",
};

export default function ElementsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">
          Element <span className="gradient-text">Explorer</span>
        </h1>
        <p className="mt-3 text-ink-muted max-w-2xl">
          Every element as a card. Filter by family or phase, search by name or
          symbol, and click through for the full profile.
        </p>
      </div>
      <ElementsExplorer />
    </div>
  );
}

import type { Metadata } from "next";
import { PeriodicTable } from "@/components/PeriodicTable";

export const metadata: Metadata = {
  title: "Periodic Table — Chemistry Atlas",
  description: "Interactive periodic table of all 118 elements.",
};

export default function PeriodicTablePage() {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 py-14">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            The <span className="gradient-text">Periodic Table</span>
          </h1>
          <p className="mt-3 text-ink-muted max-w-2xl">
            All 118 known elements, organized by atomic structure and grouped by
            chemical family. Search, filter by category, and click any element
            to explore its properties.
          </p>
        </div>
        <PeriodicTable />
      </div>
    </div>
  );
}

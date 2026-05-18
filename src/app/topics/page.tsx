import type { Metadata } from "next";
import { LearningPath } from "@/components/LearningPath";

export const metadata: Metadata = {
  title: "Learn Chemistry — Chemistry Atlas",
  description:
    "A structured chemistry curriculum — from the quantum atom to nuclear chemistry, organized into a guided learning path.",
};

export default function TopicsPage() {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-6 py-14">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight">
            Learn <span className="gradient-text">Chemistry</span>
          </h1>
          <p className="mt-3 text-ink-muted max-w-2xl">
            Two guided courses — General Chemistry 1 and 2 — taught
            intuition-first. Each module builds on the last: work through the
            path in order, or jump to what you need. Your progress is saved on
            this device.
          </p>
        </div>
        <LearningPath />
      </div>
    </div>
  );
}

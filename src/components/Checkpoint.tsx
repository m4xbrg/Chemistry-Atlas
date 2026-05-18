"use client";

import { HelpCircle } from "lucide-react";
import type { QuizQuestion } from "@/data/topics/types";
import { QuizCard } from "./QuizCard";

export function Checkpoint({ q }: { q: QuizQuestion }) {
  return (
    <div className="my-8 rounded-2xl border border-cyan/25 bg-cyan/[0.04] p-5 sm:p-6">
      <div className="flex items-center gap-2 text-cyan text-xs font-mono uppercase tracking-wide mb-4">
        <HelpCircle className="w-4 h-4" />
        Check your understanding
      </div>
      <QuizCard q={q} />
    </div>
  );
}

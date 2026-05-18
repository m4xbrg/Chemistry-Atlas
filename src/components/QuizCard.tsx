"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import type { QuizQuestion } from "@/data/topics/types";
import { cn } from "@/lib/utils";

export function QuizCard({
  q,
  index,
  total,
  onAnswered,
}: {
  q: QuizQuestion;
  index?: number;
  total?: number;
  onAnswered?: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    onAnswered?.(i === q.correctIndex);
  };

  return (
    <div>
      {index !== undefined && total !== undefined && (
        <div className="font-mono text-xs text-ink-faint mb-2">
          Question {index + 1} / {total}
        </div>
      )}
      <p className="font-medium text-[15px] leading-relaxed">{q.question}</p>

      <div className="mt-4 space-y-2">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correctIndex;
          const isPicked = i === picked;
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={answered}
              className={cn(
                "w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-center justify-between gap-3",
                !answered &&
                  "border-border bg-surface/50 hover:border-cyan hover:bg-surface cursor-pointer",
                answered && isCorrect && "border-emerald/60 bg-emerald/10 text-emerald",
                answered &&
                  isPicked &&
                  !isCorrect &&
                  "border-rose/60 bg-rose/10 text-rose",
                answered &&
                  !isCorrect &&
                  !isPicked &&
                  "border-border bg-surface/30 opacity-50"
              )}
            >
              <span>{opt}</span>
              {answered && isCorrect && <Check className="w-4 h-4 shrink-0" />}
              {answered && isPicked && !isCorrect && (
                <X className="w-4 h-4 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={cn(
            "mt-4 rounded-xl border p-4 text-sm leading-relaxed",
            picked === q.correctIndex
              ? "border-emerald/40 bg-emerald/[0.07]"
              : "border-border bg-surface/50"
          )}
        >
          <span
            className={cn(
              "font-semibold",
              picked === q.correctIndex ? "text-emerald" : "text-cyan"
            )}
          >
            {picked === q.correctIndex ? "Correct. " : "Not quite. "}
          </span>
          <span className="text-ink-muted">{q.explanation}</span>
        </div>
      )}
    </div>
  );
}

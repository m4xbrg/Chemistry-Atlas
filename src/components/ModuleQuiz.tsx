"use client";

import { useState } from "react";
import { Trophy, RotateCcw, Check, ArrowRight } from "lucide-react";
import type { QuizQuestion } from "@/data/topics/types";
import { QuizCard } from "./QuizCard";
import { useProgress } from "@/lib/useProgress";
import { cn } from "@/lib/utils";

export function ModuleQuiz({
  slug,
  questions,
}: {
  slug: string;
  questions: QuizQuestion[];
}) {
  const { recordScore, bestScore, markComplete, isComplete, ready } =
    useProgress();
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [answeredThis, setAnsweredThis] = useState(false);
  const [done, setDone] = useState(false);

  if (!questions || questions.length === 0) return null;

  const total = questions.length;
  const prevBest = ready ? bestScore(slug) : null;

  const finish = (finalCorrect: number) => {
    const pct = Math.round((finalCorrect / total) * 100);
    recordScore(slug, pct);
    setDone(true);
  };

  const onAnswered = (wasCorrect: boolean) => {
    setAnsweredThis(true);
    if (wasCorrect) setCorrect((c) => c + 1);
  };

  const next = () => {
    const last = idx === total - 1;
    if (last) {
      finish(correct);
    } else {
      setIdx((i) => i + 1);
      setAnsweredThis(false);
    }
  };

  const restart = () => {
    setStarted(true);
    setIdx(0);
    setCorrect(0);
    setAnsweredThis(false);
    setDone(false);
  };

  // ---- Intro ----
  if (!started) {
    return (
      <div className="mt-14 rounded-2xl border border-violet/30 bg-violet/[0.05] p-7 text-center">
        <div className="w-12 h-12 rounded-xl bg-surface-2 border border-border-bright grid place-items-center mx-auto mb-4">
          <Trophy className="w-6 h-6 text-violet-bright" />
        </div>
        <h2 className="text-xl font-semibold">Module Quiz</h2>
        <p className="text-sm text-ink-muted mt-2 max-w-md mx-auto">
          {total} questions to test what you just learned. Instant feedback and
          explanations after each answer.
        </p>
        {ready && prevBest !== null && (
          <p className="mt-3 text-xs font-mono text-emerald">
            Your best: {prevBest}%
          </p>
        )}
        <button
          onClick={() => setStarted(true)}
          className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan text-void font-semibold hover:bg-cyan/90 transition-colors glow-cyan"
        >
          Start quiz <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // ---- Results ----
  if (done) {
    const pct = Math.round((correct / total) * 100);
    const passed = pct >= 70;
    return (
      <div className="mt-14 rounded-2xl border border-border-bright bg-surface/50 p-8 text-center">
        <div
          className={cn(
            "text-5xl font-bold font-mono",
            passed ? "text-emerald" : "text-amber"
          )}
        >
          {pct}%
        </div>
        <p className="mt-2 text-ink-muted">
          {correct} of {total} correct
        </p>
        <p className="mt-4 text-sm max-w-md mx-auto">
          {passed
            ? "Strong work — you've got a solid grasp of this module."
            : "Good effort. Review the sections above and try again to lock it in."}
        </p>

        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <button
            onClick={restart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border-bright bg-surface font-medium hover:bg-surface-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Retake
          </button>
          {ready && !isComplete(slug) && (
            <button
              onClick={() => markComplete(slug)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald/15 text-emerald border border-emerald/40 font-medium hover:bg-emerald/20 transition-colors"
            >
              <Check className="w-4 h-4" /> Mark module complete
            </button>
          )}
          {ready && isComplete(slug) && (
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald/10 text-emerald border border-emerald/30 font-medium">
              <Check className="w-4 h-4" /> Module complete
            </span>
          )}
        </div>
      </div>
    );
  }

  // ---- In progress ----
  const q = questions[idx];
  return (
    <div className="mt-14 rounded-2xl border border-border-bright bg-surface/40 p-7">
      <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden mb-6">
        <div
          className="h-full bg-gradient-to-r from-cyan to-violet-bright transition-all duration-300"
          style={{ width: `${(idx / total) * 100}%` }}
        />
      </div>

      <QuizCard q={q} index={idx} total={total} onAnswered={onAnswered} />

      {answeredThis && (
        <button
          onClick={next}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan text-void font-semibold hover:bg-cyan/90 transition-colors"
        >
          {idx === total - 1 ? "See results" : "Next question"}
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

import { useMemo, useState } from "react";
import { CheckCircle2, Eye, Lightbulb, RotateCcw, XCircle } from "lucide-react";
import type { PracticeProblem } from "../types/course";

interface PracticeProblemCardProps {
  problem: PracticeProblem;
  isAttempted: boolean;
  isCorrect: boolean;
  onRecordAttempt: (problemId: string, isCorrect: boolean) => void;
}

export function PracticeProblemCard({
  problem,
  isAttempted,
  isCorrect,
  onRecordAttempt,
}: PracticeProblemCardProps) {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const hasAnswer = answer.trim().length > 0;

  const resultMessage = useMemo(() => {
    if (!result) {
      return null;
    }

    return result === "correct" ? "Correct. Nice work." : "Not quite. Try a hint or compare with the solution.";
  }, [result]);

  const checkAnswer = () => {
    const normalizedAnswer = answer.trim().toLowerCase();
    let answerIsCorrect = false;

    if (problem.type === "numeric") {
      const parsed = Number.parseFloat(normalizedAnswer.replace(/,/g, ""));
      const expected = Number(problem.correctAnswer);
      const tolerance = problem.tolerance ?? 0;
      answerIsCorrect = Number.isFinite(parsed) && Math.abs(parsed - expected) <= tolerance;
    } else if (problem.acceptedAnswers?.length) {
      answerIsCorrect = problem.acceptedAnswers.some((accepted) =>
        normalizedAnswer.includes(accepted.toLowerCase()),
      );
    } else {
      answerIsCorrect = normalizedAnswer === String(problem.correctAnswer).trim().toLowerCase();
    }

    setResult(answerIsCorrect ? "correct" : "incorrect");
    onRecordAttempt(problem.id, answerIsCorrect);
  };

  const reset = () => {
    setAnswer("");
    setResult(null);
    setShowHint(false);
    setShowSolution(false);
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
              {problem.topic}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
              {problem.difficulty}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
              {problem.type}
            </span>
            {isAttempted && (
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  isCorrect ? "bg-teal-50 text-teal-800" : "bg-amber-50 text-amber-800"
                }`}
              >
                {isCorrect ? "saved correct" : "saved attempt"}
              </span>
            )}
          </div>
          <p className="mt-4 text-base font-semibold leading-7 text-slate-950">{problem.prompt}</p>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {problem.type === "multiple-choice" && problem.choices ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {problem.choices.map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() => setAnswer(choice)}
                className={`min-h-11 rounded-lg border px-3 py-2 text-left text-sm font-medium transition ${
                  answer === choice
                    ? "border-teal-500 bg-teal-50 text-teal-900 ring-2 ring-teal-100"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {choice}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder={problem.type === "numeric" ? `Enter value${problem.unit ? ` in ${problem.unit}` : ""}` : "Enter answer"}
              inputMode={problem.type === "numeric" ? "decimal" : "text"}
              className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
            {problem.unit && (
              <span className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-500">
                {problem.unit}
              </span>
            )}
          </div>
        )}
      </div>

      {resultMessage && (
        <div
          aria-live="polite"
          className={`mt-4 flex items-start gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
            result === "correct" ? "bg-teal-50 text-teal-800" : "bg-rose-50 text-rose-800"
          }`}
        >
          {result === "correct" ? (
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <XCircle className="h-4 w-4" aria-hidden="true" />
          )}
          {resultMessage}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={checkAnswer}
          disabled={!hasAnswer}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-500"
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Check
        </button>
        {problem.hint && (
          <button
            type="button"
            onClick={() => setShowHint((current) => !current)}
            aria-expanded={showHint}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            {showHint ? "Hide hint" : "Show hint"}
          </button>
        )}
        <button
          type="button"
          onClick={() => setShowSolution((current) => !current)}
          aria-expanded={showSolution}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          {showSolution ? "Hide solution" : "Show solution"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          aria-label="Reset problem"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {showHint && problem.hint && (
        <p className="mt-4 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900">{problem.hint}</p>
      )}
      {showSolution && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700">
          <p className="font-semibold text-slate-900">Solution</p>
          <p className="mt-1">{problem.solution}</p>
        </div>
      )}
      {problem.type === "numeric" && (
        <p className="mt-3 text-xs leading-5 text-slate-500">
          Accepted within +/- {problem.tolerance ?? 0} {problem.unit ?? "units"}.
        </p>
      )}
    </article>
  );
}

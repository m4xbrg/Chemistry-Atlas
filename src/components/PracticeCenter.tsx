import { useMemo, useState } from "react";
import { Filter, RotateCcw } from "lucide-react";
import { practiceProblems } from "../data/practiceProblems";
import type { CourseUnit, Difficulty, ProblemType, ProgressState } from "../types/course";
import { PracticeProblemCard } from "./PracticeProblemCard";

interface PracticeCenterProps {
  units: CourseUnit[];
  progress: ProgressState;
  onRecordAttempt: (problemId: string, isCorrect: boolean) => void;
}

const allOption = "all";

export function PracticeCenter({ units, progress, onRecordAttempt }: PracticeCenterProps) {
  const [unitId, setUnitId] = useState(allOption);
  const [topic, setTopic] = useState(allOption);
  const [difficulty, setDifficulty] = useState<Difficulty | typeof allOption>(allOption);
  const [type, setType] = useState<ProblemType | typeof allOption>(allOption);

  const unitOptions = units.filter((unit) =>
    practiceProblems.some((problem) => problem.unitId === unit.id),
  );
  const topics = [...new Set(practiceProblems.map((problem) => problem.topic))];

  const filteredProblems = useMemo(
    () =>
      practiceProblems.filter((problem) => {
        const unitMatch = unitId === allOption || problem.unitId === unitId;
        const topicMatch = topic === allOption || problem.topic === topic;
        const difficultyMatch = difficulty === allOption || problem.difficulty === difficulty;
        const typeMatch = type === allOption || problem.type === type;
        return unitMatch && topicMatch && difficultyMatch && typeMatch;
      }),
    [difficulty, topic, type, unitId],
  );
  const correctRate =
    progress.attemptedProblems.length === 0
      ? 0
      : Math.round((progress.correctProblems.length / progress.attemptedProblems.length) * 100);

  const resetFilters = () => {
    setUnitId(allOption);
    setTopic(allOption);
    setDifficulty(allOption);
    setType(allOption);
  };

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Practice Center</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Chemistry Problem Set</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Filter by unit, topic, difficulty, or problem type. Attempts and correct answers are saved locally in this browser.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 px-4 py-3">
            <p className="text-2xl font-semibold text-slate-950">{progress.attemptedProblems.length}</p>
            <p className="text-xs font-medium text-slate-500">attempted</p>
          </div>
          <div className="rounded-lg bg-teal-50 px-4 py-3">
            <p className="text-2xl font-semibold text-teal-900">{progress.correctProblems.length}</p>
            <p className="text-xs font-medium text-teal-800">correct</p>
          </div>
          <div className="rounded-lg bg-amber-50 px-4 py-3">
            <p className="text-2xl font-semibold text-amber-900">{correctRate}%</p>
            <p className="text-xs font-medium text-amber-800">accuracy</p>
          </div>
        </div>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <Filter className="h-4 w-4 text-teal-700" aria-hidden="true" />
            Filters
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <Select
            label="Unit"
            value={unitId}
            onChange={setUnitId}
            options={[
              { value: allOption, label: "All" },
              ...unitOptions.map((unit) => ({
                value: unit.id,
                label: `Unit ${unit.unitNumber}: ${unit.title}`,
              })),
            ]}
          />
          <Select label="Topic" value={topic} onChange={setTopic} options={[allOption, ...topics]} />
          <Select
            label="Difficulty"
            value={difficulty}
            onChange={(value) => setDifficulty(value as Difficulty | typeof allOption)}
            options={[allOption, "basic", "standard", "challenge"]}
          />
          <Select
            label="Type"
            value={type}
            onChange={(value) => setType(value as ProblemType | typeof allOption)}
            options={[allOption, "multiple-choice", "numeric", "short-answer"]}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-600">
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium">{filteredProblems.length} shown</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium">{practiceProblems.length} total</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium">{progress.correctProblems.length} saved correct</span>
        </div>
      </section>

      {filteredProblems.length > 0 ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {filteredProblems.map((problem) => (
            <PracticeProblemCard
              key={problem.id}
              problem={problem}
              isAttempted={progress.attemptedProblems.includes(problem.id)}
              isCorrect={progress.correctProblems.includes(problem.id)}
              onRecordAttempt={onRecordAttempt}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
          <p className="text-lg font-semibold text-slate-950">No problems match those filters.</p>
          <p className="mt-2 text-sm text-slate-600">Reset the filters to return to the full problem set.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

interface SelectProps {
  label: string;
  value: string;
  options: Array<string | { value: string; label: string }>;
  onChange: (value: string) => void;
}

function Select({ label, value, options, onChange }: SelectProps) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
      >
        {options.map((option) => {
          const value = typeof option === "string" ? option : option.value;
          const label = typeof option === "string" ? option : option.label;

          return (
            <option key={value} value={value}>
              {label === allOption ? "All" : label}
            </option>
          );
        })}
      </select>
    </label>
  );
}

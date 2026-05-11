import { useMemo, useState } from "react";
import { Filter } from "lucide-react";
import { practiceProblems } from "../data/practiceProblems";
import type { Difficulty, ProblemType, ProgressState } from "../types/course";
import { PracticeProblemCard } from "./PracticeProblemCard";

interface PracticeCenterProps {
  progress: ProgressState;
  onRecordAttempt: (problemId: string, isCorrect: boolean) => void;
}

const allOption = "all";

export function PracticeCenter({ progress, onRecordAttempt }: PracticeCenterProps) {
  const [topic, setTopic] = useState(allOption);
  const [difficulty, setDifficulty] = useState<Difficulty | typeof allOption>(allOption);
  const [type, setType] = useState<ProblemType | typeof allOption>(allOption);

  const topics = [...new Set(practiceProblems.map((problem) => problem.topic))];

  const filteredProblems = useMemo(
    () =>
      practiceProblems.filter((problem) => {
        const topicMatch = topic === allOption || problem.topic === topic;
        const difficultyMatch = difficulty === allOption || problem.difficulty === difficulty;
        const typeMatch = type === allOption || problem.type === type;
        return topicMatch && difficultyMatch && typeMatch;
      }),
    [difficulty, topic, type],
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Practice Center</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Unit 0 Problem Set</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Filter by topic, difficulty, or problem type. Attempts and correct answers are saved locally in this browser.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Filter className="h-4 w-4 text-teal-700" aria-hidden="true" />
          Filters
        </div>
        <div className="grid gap-3 md:grid-cols-3">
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
        <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
          <p>{filteredProblems.length} problems shown</p>
          <p>{progress.attemptedProblems.length} attempted</p>
          <p>{progress.correctProblems.length} correct</p>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        {filteredProblems.map((problem) => (
          <PracticeProblemCard
            key={problem.id}
            problem={problem}
            onRecordAttempt={onRecordAttempt}
          />
        ))}
      </div>
    </div>
  );
}

interface SelectProps {
  label: string;
  value: string;
  options: string[];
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
        {options.map((option) => (
          <option key={option} value={option}>
            {option === allOption ? "All" : option}
          </option>
        ))}
      </select>
    </label>
  );
}

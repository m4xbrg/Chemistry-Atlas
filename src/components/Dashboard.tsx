import { ArrowRight, BookOpen, Calculator, ListChecks, Map, NotebookTabs, Search } from "lucide-react";
import type { AppView } from "../App";
import type { CourseUnit, ProgressState } from "../types/course";
import { practiceProblems } from "../data/practiceProblems";
import { ProgressBar } from "./ProgressBar";

interface DashboardProps {
  units: CourseUnit[];
  progress: ProgressState;
  onContinue: () => void;
  onNavigate: (view: AppView) => void;
}

export function Dashboard({ units, progress, onContinue, onNavigate }: DashboardProps) {
  const availableUnit = units.find((unit) => unit.status === "available");
  const lessonProgress = Math.round((progress.completedLessons.length / 7) * 100);
  const correctRate =
    progress.attemptedProblems.length === 0
      ? 0
      : Math.round((progress.correctProblems.length / progress.attemptedProblems.length) * 100);

  const statCards = [
    { label: "Current Unit", value: "Unit 0", detail: availableUnit?.title ?? "Foundations", icon: BookOpen },
    { label: "Lessons Completed", value: `${progress.completedLessons.length}/7`, detail: "Unit 0 lessons", icon: Map },
    {
      label: "Practice Attempted",
      value: `${progress.attemptedProblems.length}/${practiceProblems.length}`,
      detail: `${correctRate}% correct so far`,
      icon: ListChecks,
    },
    { label: "Tools Available", value: "2", detail: "Density and unit conversion", icon: Calculator },
  ];

  const quickLinks = [
    { label: "Course Roadmap", view: "roadmap", icon: Map },
    { label: "Practice Center", view: "practice", icon: ListChecks },
    { label: "Interactive Tools", view: "tools", icon: Calculator },
    { label: "Formula Sheet", view: "formulas", icon: NotebookTabs },
    { label: "Glossary", view: "glossary", icon: Search },
  ] satisfies Array<{ label: string; view: AppView; icon: typeof Map }>;

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
              Interactive General Chemistry
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Chemistry Atlas
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              An interactive General Chemistry learning platform for building a strong,
              quantitative foundation before moving into the full course.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
              >
                Continue learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("roadmap")}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                View roadmap
              </button>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">Overall Unit 0 Progress</p>
                <p className="text-2xl font-semibold text-slate-950">{lessonProgress}%</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-teal-700 shadow-sm">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>
            <ProgressBar value={lessonProgress} label="Lessons completed" />
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">{card.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">{card.value}</p>
                </div>
                <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{card.detail}</p>
            </div>
          );
        })}
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">Quick Links</h2>
            <p className="mt-1 text-sm text-slate-500">Jump into the main study surfaces.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.view}
                type="button"
                onClick={() => onNavigate(link.view)}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 shadow-sm transition hover:border-teal-200 hover:bg-teal-50"
              >
                <Icon className="h-5 w-5 text-teal-700" aria-hidden="true" />
                {link.label}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import { ArrowRight, BookOpen, Calculator, ListChecks, Map, NotebookTabs, Search } from "lucide-react";
import type { AppView } from "../App";
import type { CourseUnit, ProgressState } from "../types/course";
import { availableLessons } from "../data/courseData";
import { practiceProblems } from "../data/practiceProblems";
import { ProgressBar } from "./ProgressBar";

interface DashboardProps {
  units: CourseUnit[];
  progress: ProgressState;
  onContinue: () => void;
  onNavigate: (view: AppView) => void;
}

export function Dashboard({ units, progress, onContinue, onNavigate }: DashboardProps) {
  const availableLessonCount = availableLessons.length;
  const currentLesson =
    availableLessons.find((lesson) => lesson.id === progress.currentLessonId) ?? availableLessons[0];
  const lessonProgress =
    availableLessonCount === 0
      ? 0
      : Math.round((progress.completedLessons.length / availableLessonCount) * 100);
  const correctRate =
    progress.attemptedProblems.length === 0
      ? 0
      : Math.round((progress.correctProblems.length / progress.attemptedProblems.length) * 100);

  const statCards = [
    { label: "Current Lesson", value: currentLesson?.lessonNumber ?? "0.1", detail: currentLesson?.title ?? "Foundations", icon: BookOpen },
    {
      label: "Lessons Completed",
      value: `${progress.completedLessons.length}/${availableLessonCount}`,
      detail: "Available lessons",
      icon: Map,
    },
    {
      label: "Practice Attempted",
      value: `${progress.attemptedProblems.length}/${practiceProblems.length}`,
      detail: `${correctRate}% correct so far`,
      icon: ListChecks,
    },
    { label: "Roadmap Coverage", value: `${units.length}`, detail: "Units staged from 0 through 20", icon: Calculator },
  ];

  const quickLinks = [
    { label: "Course Roadmap", detail: "All 21 units", view: "roadmap", icon: Map },
    { label: "Practice Center", detail: `${practiceProblems.length} problems`, view: "practice", icon: ListChecks },
    { label: "Interactive Tools", detail: "Density, units, atoms", view: "tools", icon: Calculator },
    { label: "Formula Sheet", detail: "Core equations", view: "formulas", icon: NotebookTabs },
    { label: "Glossary", detail: "Search terms", view: "glossary", icon: Search },
  ] satisfies Array<{ label: string; detail: string; view: AppView; icon: typeof Map }>;

  return (
    <div className="space-y-7">
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-0 lg:grid-cols-[1fr_360px]">
          <div className="p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
              Interactive General Chemistry
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Chemistry Atlas
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              A focused General Chemistry workspace for lessons, practice, formulas, glossary terms,
              and interactive tools. Units 0 and 1 are ready now; the full 21-unit pathway is mapped.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-teal-900/20 transition hover:bg-teal-800"
              >
                Continue learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("roadmap")}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                View roadmap
              </button>
            </div>
          </div>
          <div className="border-t border-slate-200 bg-slate-50 p-5 sm:p-6 lg:border-l lg:border-t-0">
            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">Course Progress</p>
                  <p className="text-3xl font-semibold tracking-tight text-slate-950">{lessonProgress}%</p>
                </div>
                <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>
              <ProgressBar value={lessonProgress} label="Lessons completed" />
            </div>
            <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Up next</p>
              <p className="mt-2 text-sm font-semibold text-slate-950">
                {currentLesson?.lessonNumber} {currentLesson?.title}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {progress.completedLessons.includes(currentLesson?.id ?? "")
                  ? "This lesson is marked complete. Continue onward when you are ready."
                  : "Resume here and mark the lesson complete when the notes and examples feel steady."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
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
                className="flex min-h-24 items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:bg-teal-50 hover:shadow-md"
              >
                <Icon className="mt-0.5 h-5 w-5 flex-none text-teal-700" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold text-slate-800">{link.label}</span>
                  <span className="mt-1 block text-xs font-medium text-slate-500">{link.detail}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

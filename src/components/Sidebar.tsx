import { useState } from "react";
import {
  Atom,
  BookOpen,
  Calculator,
  FlaskConical,
  Home,
  ListChecks,
  Map,
  Menu,
  NotebookTabs,
  Search,
  X,
} from "lucide-react";
import type { AppView } from "../App";
import type { ProgressState } from "../types/course";
import { availableLessons } from "../data/courseData";
import { ProgressBar } from "./ProgressBar";

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "roadmap", label: "Roadmap", icon: Map },
  { id: "lesson", label: "Lesson Viewer", icon: BookOpen },
  { id: "practice", label: "Practice", icon: ListChecks },
  { id: "tools", label: "Tools", icon: Calculator },
  { id: "formulas", label: "Formula Sheet", icon: NotebookTabs },
  { id: "glossary", label: "Glossary", icon: Search },
] satisfies Array<{ id: AppView; label: string; icon: typeof Home }>;

interface SidebarProps {
  activeView: AppView;
  progress: ProgressState;
  onNavigate: (view: AppView) => void;
}

export function Sidebar({ activeView, progress, onNavigate }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const totalLessons = availableLessons.length;
  const lessonProgress =
    totalLessons === 0 ? 0 : Math.round((progress.completedLessons.length / totalLessons) * 100);
  const practiceProgress =
    progress.attemptedProblems.length === 0
      ? "No practice yet"
      : `${progress.correctProblems.length}/${progress.attemptedProblems.length} correct`;

  const handleNavigate = (view: AppView) => {
    onNavigate(view);
    setIsOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="border-b border-slate-200 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-700 text-white shadow-sm shadow-teal-900/20">
            <Atom className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-lg font-semibold tracking-tight text-slate-950">Chemistry Atlas</p>
            <p className="truncate text-sm text-slate-500">General Chemistry v0.2</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5" aria-label="Main navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition ${
                isActive
                  ? "bg-teal-50 text-teal-900 shadow-sm ring-1 ring-teal-100"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
            <FlaskConical className="h-4 w-4 text-teal-700" aria-hidden="true" />
            Study Progress
          </div>
          <ProgressBar value={lessonProgress} label={`${progress.completedLessons.length} of ${totalLessons} lessons`} />
          <p className="mt-3 text-xs font-medium text-slate-500">{practiceProgress}</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 shadow-sm backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700 text-white">
            <Atom className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <span className="block text-sm font-semibold text-slate-950">Chemistry Atlas</span>
            <span className="block text-xs text-slate-500">{lessonProgress}% complete</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-50"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-white lg:block">
        {sidebarContent}
      </aside>

      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/40"
            aria-label="Close navigation"
            onClick={() => setIsOpen(false)}
          />
          <aside className="relative h-full w-80 max-w-[88vw] border-r border-slate-200 shadow-xl">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-lg border border-slate-200 bg-white p-2 text-slate-700"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}

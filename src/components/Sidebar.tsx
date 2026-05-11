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
  const lessonProgress = Math.round((progress.completedLessons.length / 7) * 100);

  const handleNavigate = (view: AppView) => {
    onNavigate(view);
    setIsOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="border-b border-slate-200 p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-700 text-white shadow-sm">
            <Atom className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight text-slate-950">Chemistry Atlas</p>
            <p className="text-sm text-slate-500">General Chemistry v0.1</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Main navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                isActive
                  ? "bg-teal-50 text-teal-800"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-5">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
            <FlaskConical className="h-4 w-4 text-teal-700" aria-hidden="true" />
            Unit 0 Progress
          </div>
          <ProgressBar value={lessonProgress} label={`${progress.completedLessons.length} of 7 lessons`} />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm lg:hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700 text-white">
            <Atom className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="font-semibold text-slate-950">Chemistry Atlas</span>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="rounded-lg border border-slate-200 p-2 text-slate-700"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 lg:block">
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

import type { ReactNode } from "react";
import type { AppView } from "../App";
import type { ProgressState } from "../types/course";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  activeView: AppView;
  children: ReactNode;
  progress: ProgressState;
  onNavigate: (view: AppView) => void;
}

export function Layout({ activeView, children, progress, onNavigate }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Sidebar activeView={activeView} progress={progress} onNavigate={onNavigate} />
      <main className="lg:pl-72">
        <div className="mx-auto min-h-screen w-full max-w-7xl px-4 pb-12 pt-20 sm:px-6 lg:px-8 lg:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}

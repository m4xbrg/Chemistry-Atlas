import { ChevronDown } from "lucide-react";
import type { LessonSection as LessonSectionType } from "../types/course";

interface LessonSectionProps {
  section: LessonSectionType;
  defaultOpen?: boolean;
}

export function LessonSection({ section, defaultOpen = false }: LessonSectionProps) {
  return (
    <details
      className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      open={defaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-slate-950">{section.heading}</h3>
        <ChevronDown className="h-5 w-5 text-slate-400 transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <p className="mt-4 leading-7 text-slate-600">{section.body}</p>
    </details>
  );
}

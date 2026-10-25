import { ChevronDown } from "lucide-react";
import type { LessonSection as LessonSectionType } from "../types/course";

interface LessonSectionProps {
  section: LessonSectionType;
  defaultOpen?: boolean;
}

export function LessonSection({ section, defaultOpen = false }: LessonSectionProps) {
  return (
    <details
      className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm open:border-teal-100 open:shadow-md"
      open={defaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
        <h3 className="text-base font-semibold leading-6 text-slate-950">{section.heading}</h3>
        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-slate-50 text-slate-500 transition group-open:bg-teal-50 group-open:text-teal-700">
          <ChevronDown className="h-5 w-5 transition group-open:rotate-180" aria-hidden="true" />
        </span>
      </summary>
      <div className="mt-4 max-w-3xl space-y-3 text-base leading-8 text-slate-600">
        {section.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {section.bullets && (
          <ul className="list-disc space-y-2 pl-5">
            {section.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}

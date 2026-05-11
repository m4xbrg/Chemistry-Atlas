import { ArrowRight, Clock, Lock, Sparkles } from "lucide-react";
import type { CourseUnit } from "../types/course";

interface UnitCardProps {
  unit: CourseUnit;
  onOpenLesson: (lessonId: string) => void;
}

export function UnitCard({ unit, onOpenLesson }: UnitCardProps) {
  const isAvailable = unit.status === "available";
  const firstLesson = unit.lessons[0];

  return (
    <article className="flex min-h-72 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-teal-700">Unit {unit.unitNumber}</p>
          <h2 className="mt-2 text-lg font-semibold leading-7 text-slate-950">{unit.title}</h2>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            isAvailable ? "bg-teal-50 text-teal-800" : "bg-slate-100 text-slate-500"
          }`}
        >
          {isAvailable ? "Available" : "Coming Soon"}
        </span>
      </div>

      <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">{unit.description}</p>

      <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-slate-500">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {unit.difficulty}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {unit.estimatedHours} hours
        </span>
      </div>

      <button
        type="button"
        disabled={!isAvailable || !firstLesson}
        onClick={() => firstLesson && onOpenLesson(firstLesson.id)}
        className={`mt-5 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
          isAvailable
            ? "bg-teal-700 text-white hover:bg-teal-800"
            : "cursor-not-allowed bg-slate-100 text-slate-400"
        }`}
      >
        {isAvailable ? (
          <>
            Open unit
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        ) : (
          <>
            <Lock className="h-4 w-4" aria-hidden="true" />
            Locked for v0.1
          </>
        )}
      </button>
    </article>
  );
}

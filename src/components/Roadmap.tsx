import type { CourseUnit } from "../types/course";
import { UnitCard } from "./UnitCard";

interface RoadmapProps {
  units: CourseUnit[];
  onOpenLesson: (lessonId: string) => void;
}

export function Roadmap({ units, onOpenLesson }: RoadmapProps) {
  const availableCount = units.filter((unit) => unit.status === "available").length;
  const comingSoonCount = units.length - availableCount;

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Course Roadmap</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">General Chemistry Pathway</h1>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              Units 0 and 1 are open for study in this prototype. Units 2 through 20 are staged as the complete
              Chemistry Atlas course architecture.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center sm:min-w-80">
            <div className="rounded-lg bg-slate-50 px-3 py-3">
              <p className="text-2xl font-semibold text-slate-950">{units.length}</p>
              <p className="text-xs font-medium text-slate-500">units</p>
            </div>
            <div className="rounded-lg bg-teal-50 px-3 py-3">
              <p className="text-2xl font-semibold text-teal-900">{availableCount}</p>
              <p className="text-xs font-medium text-teal-800">open</p>
            </div>
            <div className="rounded-lg bg-amber-50 px-3 py-3">
              <p className="text-2xl font-semibold text-amber-900">{comingSoonCount}</p>
              <p className="text-xs font-medium text-amber-800">staged</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {units.map((unit) => (
          <UnitCard key={unit.id} unit={unit} onOpenLesson={onOpenLesson} />
        ))}
      </div>
    </div>
  );
}

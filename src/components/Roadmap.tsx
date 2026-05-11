import type { CourseUnit } from "../types/course";
import { UnitCard } from "./UnitCard";

interface RoadmapProps {
  units: CourseUnit[];
  onOpenLesson: (lessonId: string) => void;
}

export function Roadmap({ units, onOpenLesson }: RoadmapProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Course Roadmap</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">General Chemistry Pathway</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Unit 0 is open for study in this prototype. Units 1 through 20 are staged as the complete
          Chemistry Atlas course architecture.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {units.map((unit) => (
          <UnitCard key={unit.id} unit={unit} onOpenLesson={onOpenLesson} />
        ))}
      </div>
    </div>
  );
}

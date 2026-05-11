import { DensityCalculator } from "../tools/DensityCalculator";
import { UnitConverter } from "../tools/UnitConverter";

export function InteractiveTools() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Interactive Tools</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Calculation Workbench</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Focused tools for Unit 0 measurement and conversion work.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <DensityCalculator />
        <UnitConverter />
      </div>
    </div>
  );
}

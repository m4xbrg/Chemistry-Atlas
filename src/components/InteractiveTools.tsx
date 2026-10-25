import { AtomBuilder } from "../tools/AtomBuilder";
import { DensityCalculator } from "../tools/DensityCalculator";
import { UnitConverter } from "../tools/UnitConverter";

export function InteractiveTools() {
  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Interactive Tools</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Calculation Workbench</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Focused tools for measurement, conversions, density, and atomic structure. Results update as values change, so students can test setups quickly while studying.
        </p>
      </header>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="xl:col-span-2">
          <AtomBuilder />
        </div>
        <DensityCalculator />
        <UnitConverter />
      </div>
    </div>
  );
}

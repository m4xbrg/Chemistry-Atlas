import { formulas } from "../data/formulas";

export function FormulaSheet() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Formula Sheet</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Unit 0 Reference</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          A compact reference for measurement, conversions, density, and experimental error.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {formulas.map((formula) => (
          <article key={formula.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">{formula.name}</h2>
            <p className="mt-3 rounded-lg bg-slate-950 px-3 py-2 font-mono text-sm text-white">
              {formula.equation}
            </p>
            <ul className="mt-4 space-y-1 text-sm leading-6 text-slate-600">
              {formula.variables.map((variable) => (
                <li key={variable}>- {variable}</li>
              ))}
            </ul>
            <p className="mt-4 rounded-lg bg-teal-50 px-3 py-2 text-sm leading-6 text-teal-900">
              Example: {formula.example}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { formulas } from "../data/formulas";

export function FormulaSheet() {
  const [query, setQuery] = useState("");
  const filteredFormulas = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return formulas;
    }

    return formulas.filter((formula) =>
      [formula.name, formula.equation, formula.example, ...formula.variables]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Formula Sheet</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Course Reference</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          A compact reference for measurement, conversions, density, atomic structure, and experimental error.
        </p>
      </header>

      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search formulas, variables, or examples"
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-11 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
        />
      </label>

      {filteredFormulas.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredFormulas.map((formula) => (
            <article key={formula.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md">
              <h2 className="text-lg font-semibold text-slate-950">{formula.name}</h2>
              <p className="mt-3 overflow-x-auto rounded-lg bg-slate-950 px-3 py-3 font-mono text-sm text-white">
                {formula.equation}
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                {formula.variables.map((variable) => (
                  <li key={variable} className="rounded-lg bg-slate-50 px-3 py-2">{variable}</li>
                ))}
              </ul>
              <p className="mt-4 rounded-lg border border-teal-100 bg-teal-50 px-3 py-2 text-sm leading-6 text-teal-900">
                Example: {formula.example}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
          <p className="text-lg font-semibold text-slate-950">No formulas found.</p>
          <p className="mt-2 text-sm text-slate-600">Try searching for density, kelvin, percent error, or conversion.</p>
        </div>
      )}
    </div>
  );
}

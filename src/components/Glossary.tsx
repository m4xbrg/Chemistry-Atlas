import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { glossaryTerms } from "../data/glossary";

export function Glossary() {
  const [query, setQuery] = useState("");

  const filteredTerms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return glossaryTerms;
    }

    return glossaryTerms.filter((term) => {
      const searchable = [term.term, term.definition, ...term.tags].join(" ").toLowerCase();
      return searchable.includes(normalizedQuery);
    });
  }, [query]);

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Glossary</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Chemistry Language</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Search foundational vocabulary from the open units and the beginning of the General Chemistry roadmap.
        </p>
      </header>

      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search terms, definitions, or tags"
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-11 py-3 pr-24 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-2 top-1/2 inline-flex min-h-8 -translate-y-1/2 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        )}
      </label>
      <p className="text-sm font-medium text-slate-500">
        Showing {filteredTerms.length} of {glossaryTerms.length} terms
      </p>

      {filteredTerms.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredTerms.map((term) => (
            <article key={term.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md">
              <h2 className="text-lg font-semibold capitalize text-slate-950">{term.term}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{term.definition}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {term.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
          <p className="text-lg font-semibold text-slate-950">No glossary terms found.</p>
          <p className="mt-2 text-sm text-slate-600">Search by term, definition, or tag.</p>
        </div>
      )}
    </div>
  );
}

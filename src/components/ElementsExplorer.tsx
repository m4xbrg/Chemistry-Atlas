"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { elements, type ChemElement, type ElementCategory } from "@/data/elements";
import { categoryMeta, allCategories } from "@/lib/categories";
import { cn } from "@/lib/utils";

export function ElementsExplorer() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<ElementCategory | null>(null);
  const [phase, setPhase] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return elements.filter((el) => {
      if (cat && el.category !== cat) return false;
      if (phase && el.phase !== phase) return false;
      if (!q) return true;
      return (
        el.name.toLowerCase().includes(q) ||
        el.symbol.toLowerCase().includes(q) ||
        String(el.atomicNumber) === q
      );
    });
  }, [query, cat, phase]);

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search elements…"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-surface border border-border focus:border-cyan focus:outline-none text-sm placeholder:text-ink-faint"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["solid", "liquid", "gas"].map((p) => (
            <button
              key={p}
              onClick={() => setPhase(phase === p ? null : p)}
              className={cn(
                "text-xs px-3 py-1.5 rounded-full border capitalize transition-colors",
                phase === p
                  ? "bg-cyan text-void border-cyan font-semibold"
                  : "border-border text-ink-muted hover:text-ink"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-8">
        {allCategories.map((c) => {
          const m = categoryMeta[c];
          const on = cat === c;
          return (
            <button
              key={c}
              onClick={() => setCat(on ? null : c)}
              className="text-[11px] px-2.5 py-1 rounded-full border transition-all"
              style={{
                borderColor: m.color + (on ? "" : "44"),
                background: on ? m.color : "transparent",
                color: on ? "#060912" : undefined,
                fontWeight: on ? 600 : 400,
              }}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {filtered.map((el: ChemElement) => {
          const m = categoryMeta[el.category];
          return (
            <Link
              key={el.atomicNumber}
              href={`/elements/${el.symbol}`}
              className="glass rounded-xl p-4 transition-all hover:-translate-y-1 group"
              style={{ borderColor: m.color + "33" }}
            >
              <div className="flex items-start justify-between">
                <span
                  className="text-2xl font-bold"
                  style={{ color: m.color }}
                >
                  {el.symbol}
                </span>
                <span className="font-mono text-xs text-ink-faint">
                  {el.atomicNumber}
                </span>
              </div>
              <div className="mt-2 font-medium text-sm">{el.name}</div>
              <div className="mt-0.5 text-xs text-ink-faint font-mono">
                {el.atomicMass} u
              </div>
              <div
                className="mt-3 text-[10px] px-2 py-0.5 rounded-full inline-block border"
                style={{ color: m.color, borderColor: m.color + "44" }}
              >
                {m.label}
              </div>
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-ink-faint py-16">
          No elements match your filters.
        </p>
      )}
    </div>
  );
}

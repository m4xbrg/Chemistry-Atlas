"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { elements, type ChemElement, type ElementCategory } from "@/data/elements";
import { categoryMeta, allCategories } from "@/lib/categories";
import { ElementTile } from "./ElementTile";
import { ElementDetailPanel } from "./ElementDetailPanel";
import { cn } from "@/lib/utils";

function gridPos(el: ChemElement): { col: number; row: number } | null {
  // Lanthanides 57–71 → dedicated row 9, Actinides 89–103 → row 10
  if (el.atomicNumber >= 57 && el.atomicNumber <= 71) {
    return { col: el.atomicNumber - 57 + 3, row: 9 };
  }
  if (el.atomicNumber >= 89 && el.atomicNumber <= 103) {
    return { col: el.atomicNumber - 89 + 3, row: 10 };
  }
  if (el.group == null) return null;
  return { col: el.group, row: el.period };
}

export function PeriodicTable() {
  const [selected, setSelected] = useState<ChemElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<ElementCategory | null>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (el: ChemElement) => {
      if (activeCat && el.category !== activeCat) return false;
      if (!q) return true;
      return (
        el.name.toLowerCase().includes(q) ||
        el.symbol.toLowerCase().includes(q) ||
        String(el.atomicNumber) === q
      );
    };
  }, [query, activeCat]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-6">
        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, symbol, number…"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-surface border border-border focus:border-cyan focus:outline-none text-sm placeholder:text-ink-faint"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {allCategories.map((c) => {
            const m = categoryMeta[c];
            const on = activeCat === c;
            return (
              <button
                key={c}
                onClick={() => setActiveCat(on ? null : c)}
                className={cn(
                  "text-[11px] px-2.5 py-1 rounded-full border transition-all",
                  on ? "text-void font-semibold" : "text-ink-muted hover:text-ink"
                )}
                style={{
                  borderColor: m.color + (on ? "" : "44"),
                  background: on ? m.color : "transparent",
                }}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto pb-4">
        <div
          className="grid gap-1 min-w-[860px]"
          style={{
            gridTemplateColumns: "repeat(18, minmax(0, 1fr))",
            gridTemplateRows: "repeat(7, auto) 0.5rem auto auto",
          }}
        >
          {elements.map((el) => {
            const pos = gridPos(el);
            if (!pos) return null;
            return (
              <div
                key={el.atomicNumber}
                style={{ gridColumn: pos.col, gridRow: pos.row }}
              >
                <ElementTile
                  element={el}
                  onClick={() => setSelected(el)}
                  dimmed={!matches(el)}
                />
              </div>
            );
          })}

          {/* f-block link markers */}
          <div
            style={{ gridColumn: 3, gridRow: 6 }}
            className="aspect-square rounded-md border border-dashed border-cat-lanthanide/40 grid place-items-center text-[8px] text-cat-lanthanide/70"
          >
            57-71
          </div>
          <div
            style={{ gridColumn: 3, gridRow: 7 }}
            className="aspect-square rounded-md border border-dashed border-cat-actinide/40 grid place-items-center text-[8px] text-cat-actinide/70"
          >
            89-103
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs text-ink-faint font-mono text-center">
        {elements.length} elements · click any tile for details
      </p>

      <ElementDetailPanel element={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

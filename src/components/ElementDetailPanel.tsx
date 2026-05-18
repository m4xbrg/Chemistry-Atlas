"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ChemElement } from "@/data/elements";
import { categoryMeta } from "@/lib/categories";

function Stat({ label, value }: { label: string; value: string | number | null }) {
  return (
    <div className="rounded-lg border border-border bg-surface/60 px-3 py-2.5">
      <div className="text-[10px] uppercase tracking-wide text-ink-faint">{label}</div>
      <div className="font-mono text-sm mt-0.5 text-ink">
        {value === null || value === undefined || value === "" ? "—" : value}
      </div>
    </div>
  );
}

export function ElementDetailPanel({
  element,
  onClose,
}: {
  element: ChemElement | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {element && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-void/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md overflow-y-auto border-l border-border-bright bg-bg"
          >
            <div
              className="relative p-6 pb-8"
              style={{
                background: `linear-gradient(160deg, ${categoryMeta[element.category].color}22, transparent 70%)`,
              }}
            >
              <button
                onClick={onClose}
                className="absolute right-5 top-5 p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-surface"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-start gap-4">
                <div
                  className="grid place-items-center w-20 h-20 rounded-xl border text-3xl font-bold"
                  style={{
                    color: categoryMeta[element.category].color,
                    borderColor: categoryMeta[element.category].color + "66",
                    background: categoryMeta[element.category].color + "14",
                  }}
                >
                  {element.symbol}
                </div>
                <div>
                  <div className="font-mono text-xs text-ink-faint">
                    #{element.atomicNumber}
                  </div>
                  <h2 className="text-2xl font-bold">{element.name}</h2>
                  <span
                    className="inline-block mt-1.5 text-xs px-2 py-0.5 rounded-full border"
                    style={{
                      color: categoryMeta[element.category].color,
                      borderColor: categoryMeta[element.category].color + "55",
                    }}
                  >
                    {categoryMeta[element.category].label}
                  </span>
                </div>
              </div>
            </div>

            <div className="px-6 space-y-6">
              <p className="text-sm leading-relaxed text-ink-muted">
                {element.summary}
              </p>

              <div className="grid grid-cols-2 gap-2">
                <Stat label="Atomic mass" value={element.atomicMass} />
                <Stat label="Phase (STP)" value={element.phase} />
                <Stat label="Group" value={element.group} />
                <Stat label="Period" value={element.period} />
                <Stat label="Block" value={element.block} />
                <Stat label="Electroneg." value={element.electronegativity} />
                <Stat label="Melting (K)" value={element.meltingPoint} />
                <Stat label="Boiling (K)" value={element.boilingPoint} />
                <Stat label="Density" value={element.density} />
                <Stat label="Ionization" value={element.ionizationEnergy} />
              </div>

              <div>
                <div className="text-[10px] uppercase tracking-wide text-ink-faint mb-1.5">
                  Electron configuration
                </div>
                <div className="font-mono text-sm rounded-lg border border-border bg-surface/60 px-3 py-2.5">
                  {element.electronConfiguration}
                  <span className="text-ink-faint">
                    {" "}
                    · {element.electronConfigurationShort}
                  </span>
                </div>
              </div>

              <div>
                <div className="text-[10px] uppercase tracking-wide text-ink-faint mb-2">
                  Common uses
                </div>
                <ul className="space-y-1.5">
                  {element.uses.map((u) => (
                    <li
                      key={u}
                      className="text-sm text-ink-muted flex items-start gap-2"
                    >
                      <span className="text-cyan mt-1.5 w-1 h-1 rounded-full bg-cyan shrink-0" />
                      {u}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between text-xs text-ink-faint border-t border-border pt-4">
                <span>
                  Discovered: {element.discoveredBy} ({element.yearDiscovered})
                </span>
              </div>

              <Link
                href={`/elements/${element.symbol}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-cyan text-void font-semibold hover:bg-cyan/90 transition-colors mb-8"
              >
                Full element profile <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

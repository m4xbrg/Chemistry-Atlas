"use client";

import type { ChemElement } from "@/data/elements";
import { categoryMeta } from "@/lib/categories";
import { cn } from "@/lib/utils";

export function ElementTile({
  element,
  onClick,
  dimmed,
  style,
}: {
  element: ChemElement;
  onClick: () => void;
  dimmed?: boolean;
  style?: React.CSSProperties;
}) {
  const meta = categoryMeta[element.category];
  return (
    <button
      onClick={onClick}
      style={{ ...style, "--c": meta.color } as React.CSSProperties}
      className={cn(
        "group relative aspect-square rounded-md border bg-surface/70 p-1 flex flex-col items-center justify-center transition-all duration-150",
        "border-[color:var(--c)]/30 hover:border-[color:var(--c)] hover:z-10 hover:scale-[1.18] hover:shadow-[0_0_18px_-2px_var(--c)]",
        dimmed && "opacity-25 saturate-0"
      )}
      title={`${element.name} — ${meta.label}`}
    >
      <span className="absolute top-1 left-1.5 text-[8px] sm:text-[9px] font-mono text-ink-faint">
        {element.atomicNumber}
      </span>
      <span
        className="text-[13px] sm:text-base font-bold leading-none"
        style={{ color: meta.color }}
      >
        {element.symbol}
      </span>
      <span className="hidden sm:block text-[7px] mt-1 text-ink-muted truncate w-full text-center">
        {element.name}
      </span>
    </button>
  );
}

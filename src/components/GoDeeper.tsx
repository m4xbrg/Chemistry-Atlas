"use client";

import { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function GoDeeper({
  heading,
  body,
}: {
  heading: string;
  body: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-5 rounded-xl border border-violet/25 bg-violet/[0.04] overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-2.5 px-5 py-3.5 text-left"
      >
        <Sparkles className="w-4 h-4 text-violet-bright shrink-0" />
        <span className="text-sm font-medium flex-1">
          <span className="text-violet-bright font-mono text-[11px] uppercase tracking-wide mr-2">
            Go deeper
          </span>
          {heading}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-ink-faint transition-transform shrink-0",
            open && "rotate-180"
          )}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 pt-1 text-sm text-ink-muted leading-relaxed space-y-4 border-t border-violet/15">
          {body
            .split("\n")
            .filter(Boolean)
            .map((p, i) => (
              <p key={i} className={i === 0 ? "pt-4" : undefined}>
                {p}
              </p>
            ))}
          <p className="text-[11px] text-ink-faint italic">
            Beyond General Chemistry 1 — useful context, not required to move on.
          </p>
        </div>
      )}
    </div>
  );
}

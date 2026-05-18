"use client";

import Link from "next/link";
import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import { adjacentSlugs } from "@/data/curriculum";
import { topics } from "@/data/topics";
import { useProgress } from "@/lib/useProgress";
import { cn } from "@/lib/utils";

export function LessonControls({ slug }: { slug: string }) {
  const { isComplete, toggle, ready } = useProgress();
  const done = isComplete(slug);
  const { prev, next } = adjacentSlugs(slug);

  const link = (s: string | null, dir: "prev" | "next") => {
    if (!s) return <span />;
    const t = topics.find((x) => x.slug === s);
    return (
      <Link
        href={`/topics/${s}`}
        className="group flex-1 glass rounded-xl p-4 transition-all hover:-translate-y-0.5"
      >
        <span className="text-[11px] text-ink-faint flex items-center gap-1">
          {dir === "prev" ? (
            <>
              <ArrowLeft className="w-3 h-3" /> Previous
            </>
          ) : (
            <>
              Next <ArrowRight className="w-3 h-3" />
            </>
          )}
        </span>
        <span className="block mt-1 text-sm font-medium">
          {t?.title ?? s}
        </span>
      </Link>
    );
  };

  return (
    <div className="mt-14">
      <button
        onClick={() => toggle(slug)}
        disabled={!ready}
        className={cn(
          "w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all",
          done
            ? "bg-emerald/15 text-emerald border border-emerald/40"
            : "bg-cyan text-void hover:bg-cyan/90 glow-cyan"
        )}
      >
        <Check className="w-4 h-4" />
        {done ? "Completed — click to unmark" : "Mark lesson complete"}
      </button>

      <div className="flex gap-3 mt-6">
        {link(prev, "prev")}
        {link(next, "next")}
      </div>
    </div>
  );
}

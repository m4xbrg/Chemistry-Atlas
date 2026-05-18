"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Check, Lock, ArrowRight, CircleDashed } from "lucide-react";
import {
  curriculum,
  courseMeta,
  type Course,
} from "@/data/curriculum";
import { topics } from "@/data/topics";
import { topicIcons, accentColor } from "@/lib/topicIcons";
import { useProgress } from "@/lib/useProgress";
import { cn } from "@/lib/utils";

const diffColor: Record<string, string> = {
  Beginner: "#34d399",
  Intermediate: "#ffb020",
  Advanced: "#fb7185",
};

const COURSES: Course[] = ["gc1", "gc2"];

export function LearningPath() {
  const { isComplete, ready } = useProgress();
  const [course, setCourse] = useState<Course>("gc1");

  const units = curriculum.filter((u) => u.course === course);
  const courseSlugs = units.flatMap((u) => u.entries.map((e) => e.slug));
  const written = courseSlugs.filter((s) =>
    topics.some((t) => t.slug === s)
  );
  const doneCount = written.filter((s) => isComplete(s)).length;
  const pct = written.length
    ? Math.round((doneCount / written.length) * 100)
    : 0;

  return (
    <div>
      {/* Course tabs */}
      <div className="flex gap-2 mb-8">
        {COURSES.map((c) => {
          const active = c === course;
          const meta = courseMeta[c];
          return (
            <button
              key={c}
              onClick={() => setCourse(c)}
              className={cn(
                "flex-1 text-left rounded-2xl border px-5 py-4 transition-all",
                active
                  ? "border-cyan/50 bg-cyan/[0.06]"
                  : "border-border bg-surface/40 hover:border-border-bright"
              )}
            >
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "font-mono text-xs px-2 py-0.5 rounded-full border",
                    active
                      ? "text-cyan border-cyan/40"
                      : "text-ink-faint border-border"
                  )}
                >
                  {meta.short}
                </span>
                <span className="font-semibold text-sm">{meta.label}</span>
              </div>
              <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                {meta.blurb}
              </p>
            </button>
          );
        })}
      </div>

      {/* Progress header */}
      <div className="glass rounded-2xl p-6 mb-10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">
            {courseMeta[course].label} progress
          </span>
          <span className="font-mono text-sm text-cyan">
            {ready ? `${doneCount}/${written.length}` : "—"} lessons
          </span>
        </div>
        <div className="h-2 rounded-full bg-surface-2 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan to-violet-bright transition-all duration-500"
            style={{ width: ready ? `${pct}%` : "0%" }}
          />
        </div>
        {course === "gc2" && written.length === 0 && (
          <p className="mt-3 text-xs text-ink-faint">
            GC2 modules are mapped out and unlock as their content is written.
          </p>
        )}
      </div>

      <div className="space-y-12">
        {units.map((unit) => (
          <section key={unit.id}>
            <div className="mb-5">
              <h2 className="text-xl font-semibold tracking-tight">
                {unit.title}
              </h2>
              <p className="text-sm text-ink-muted mt-1">{unit.summary}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {unit.entries.map((entry) => {
                const topic = topics.find((t) => t.slug === entry.slug);
                const comingSoon = !topic;
                const done = isComplete(entry.slug);
                const Icon = topic
                  ? topicIcons[topic.icon] ?? topicIcons.atom
                  : CircleDashed;
                const color = topic
                  ? accentColor[topic.accent] ?? accentColor.cyan
                  : "#5f6d8c";

                const unmetPrereqs = entry.prerequisites.filter(
                  (p) => !isComplete(p)
                );

                const inner = (
                  <div
                    className={cn(
                      "glass rounded-2xl p-6 h-full transition-all relative",
                      !comingSoon && "group hover:-translate-y-1",
                      comingSoon && "opacity-55"
                    )}
                    style={{ borderColor: color + "2e" }}
                  >
                    {done && (
                      <span className="absolute top-4 right-4 inline-flex items-center gap-1 text-[11px] text-emerald">
                        <Check className="w-3.5 h-3.5" /> Done
                      </span>
                    )}
                    {comingSoon && (
                      <span className="absolute top-4 right-4 inline-flex items-center gap-1 text-[11px] text-ink-faint">
                        <Lock className="w-3 h-3" /> Coming soon
                      </span>
                    )}

                    <div
                      className="w-11 h-11 rounded-xl grid place-items-center border mb-4"
                      style={{
                        color,
                        borderColor: color + "44",
                        background: color + "12",
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="font-semibold">
                      {topic?.title ?? entry.title}
                    </h3>
                    <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                      {topic?.tagline ??
                        "This module is on the roadmap and will unlock soon."}
                    </p>

                    {topic && (
                      <div className="flex items-center gap-3 mt-4 text-xs">
                        <span
                          className="px-2 py-0.5 rounded-full border"
                          style={{
                            color: diffColor[topic.difficulty],
                            borderColor: diffColor[topic.difficulty] + "44",
                          }}
                        >
                          {topic.difficulty}
                        </span>
                        <span className="flex items-center gap-1 text-ink-faint">
                          <Clock className="w-3.5 h-3.5" /> {topic.estMinutes}{" "}
                          min
                        </span>
                        <span className="ml-auto inline-flex items-center gap-1 text-cyan opacity-0 group-hover:opacity-100 transition-opacity">
                          Open <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    )}

                    {topic && unmetPrereqs.length > 0 && (
                      <p className="mt-3 text-[11px] text-ink-faint">
                        Recommended first:{" "}
                        {unmetPrereqs
                          .map(
                            (p) =>
                              topics.find((t) => t.slug === p)?.title ?? p
                          )
                          .join(", ")}
                      </p>
                    )}
                  </div>
                );

                return comingSoon ? (
                  <div key={entry.slug}>{inner}</div>
                ) : (
                  <Link key={entry.slug} href={`/topics/${entry.slug}`}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

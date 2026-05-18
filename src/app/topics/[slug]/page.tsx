import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, BookOpen, GitBranch } from "lucide-react";
import { topics } from "@/data/topics";
import { topicIcons, accentColor } from "@/lib/topicIcons";
import { curriculumEntry, unitForSlug } from "@/data/curriculum";
import { LessonControls } from "@/components/LessonControls";
import { Checkpoint } from "@/components/Checkpoint";
import { ModuleQuiz } from "@/components/ModuleQuiz";
import { GoDeeper } from "@/components/GoDeeper";
import { Lightbulb } from "lucide-react";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = topics.find((x) => x.slug === slug);
  return {
    title: t ? `${t.title} — Chemistry Atlas` : "Topic",
    description: t?.overview,
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) notFound();
  const Icon = topicIcons[topic.icon] ?? topicIcons.atom;
  const color = accentColor[topic.accent] ?? accentColor.cyan;
  const entry = curriculumEntry(slug);
  const unit = unitForSlug(slug);
  const prereqTopics = (entry?.prerequisites ?? [])
    .map((p) => topics.find((t) => t.slug === p))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="relative">
      <div
        className="absolute inset-x-0 top-0 h-72 pointer-events-none"
        style={{ background: `linear-gradient(180deg, ${color}1c, transparent)` }}
      />
      <div className="relative mx-auto max-w-3xl px-6 py-12">
        <Link
          href="/topics"
          className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> All modules
        </Link>

        <div
          className="w-14 h-14 rounded-2xl grid place-items-center border mb-6"
          style={{ color, borderColor: color + "44", background: color + "12" }}
        >
          <Icon className="w-7 h-7" />
        </div>

        <h1 className="text-4xl font-bold tracking-tight">{topic.title}</h1>
        <p className="mt-3 text-lg text-ink-muted">{topic.tagline}</p>

        <div className="flex items-center gap-4 mt-5 text-xs text-ink-faint">
          <span className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> {topic.difficulty}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> {topic.estMinutes} min read
          </span>
          <span>{topic.sections.length} sections</span>
          {unit && (
            <span className="flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5" /> {unit.title}
            </span>
          )}
        </div>

        <p className="mt-8 text-ink-muted leading-relaxed border-l-2 pl-5"
          style={{ borderColor: color + "66" }}
        >
          {topic.overview}
        </p>

        <div
          className="mt-6 flex items-start gap-3 rounded-xl border px-5 py-4"
          style={{ borderColor: color + "44", background: color + "0e" }}
        >
          <Lightbulb className="w-5 h-5 mt-0.5 shrink-0" style={{ color }} />
          <div>
            <div className="text-[11px] uppercase tracking-wide text-ink-faint mb-1">
              The big idea
            </div>
            <p className="text-sm leading-relaxed">{topic.bigIdea}</p>
          </div>
        </div>

        {prereqTopics.length > 0 && (
          <div className="mt-6 glass rounded-xl p-5">
            <div className="text-[11px] uppercase tracking-wide text-ink-faint mb-2.5">
              Recommended background
            </div>
            <div className="flex flex-wrap gap-2">
              {prereqTopics.map((p) => (
                <Link
                  key={p.slug}
                  href={`/topics/${p.slug}`}
                  className="text-sm px-3 py-1.5 rounded-lg border border-border bg-surface/60 hover:border-cyan hover:text-cyan transition-colors"
                >
                  {p.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 space-y-12">
          {topic.sections.map((s, i) => (
            <section key={i}>
              <h2 className="text-2xl font-semibold tracking-tight flex items-baseline gap-3">
                <span className="font-mono text-sm" style={{ color }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.heading}
              </h2>
              <div className="mt-4 text-ink leading-relaxed space-y-4">
                {s.intuition.split("\n").filter(Boolean).map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>

              <div
                className="mt-5 rounded-xl border-l-2 pl-5 py-1"
                style={{ borderColor: color + "55" }}
              >
                <div className="text-[11px] uppercase tracking-wide text-ink-faint mb-1.5">
                  The precise version
                </div>
                <div className="text-ink-muted leading-relaxed space-y-3 text-[15px]">
                  {s.formal.split("\n").filter(Boolean).map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>

              {s.keyEquation && (
                <div
                  className="mt-5 rounded-xl border px-5 py-4 font-mono text-center text-lg"
                  style={{
                    borderColor: color + "44",
                    background: color + "0e",
                    color,
                  }}
                >
                  {s.keyEquation}
                </div>
              )}

              {s.workedExample && (
                <div className="mt-5 glass rounded-xl p-5">
                  <div className="text-[11px] uppercase tracking-wide text-ink-faint mb-2">
                    Worked example
                  </div>
                  <p className="text-sm font-medium leading-relaxed">
                    {s.workedExample.prompt}
                  </p>
                  <div className="mt-3 pt-3 border-t border-border text-sm text-ink-muted leading-relaxed space-y-2">
                    {s.workedExample.solution
                      .split("\n")
                      .filter(Boolean)
                      .map((p, j) => (
                        <p key={j}>{p}</p>
                      ))}
                  </div>
                </div>
              )}

              {s.goDeeper && (
                <GoDeeper
                  heading={s.goDeeper.heading}
                  body={s.goDeeper.body}
                />
              )}

              {s.checkpoint && <Checkpoint q={s.checkpoint} />}
            </section>
          ))}
        </div>

        <div className="mt-16 glass rounded-2xl p-7">
          <h2 className="text-xl font-semibold mb-5">Key terms</h2>
          <dl className="space-y-4">
            {topic.keyTerms.map((kt) => (
              <div key={kt.term} className="grid sm:grid-cols-[160px_1fr] gap-1 sm:gap-4">
                <dt className="font-semibold text-sm" style={{ color }}>
                  {kt.term}
                </dt>
                <dd className="text-sm text-ink-muted">{kt.definition}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ModuleQuiz slug={slug} questions={topic.quiz} />

        <LessonControls slug={slug} />
      </div>
    </div>
  );
}

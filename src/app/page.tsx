import Link from "next/link";
import { Atom, FlaskConical, Grid3x3, ArrowRight, Sparkles } from "lucide-react";
import { AtomVisual } from "@/components/AtomVisual";

const features = [
  {
    icon: Grid3x3,
    title: "Interactive Periodic Table",
    desc: "Every one of the 118 elements, color-coded by family. Click any tile for a deep dive into its properties, history, and real-world uses.",
    href: "/periodic-table",
    accent: "text-cyan",
  },
  {
    icon: FlaskConical,
    title: "Guided Learning Modules",
    desc: "From atomic structure to organic chemistry — six structured modules with clear explanations, key equations, and worked examples.",
    href: "/topics",
    accent: "text-violet-bright",
  },
  {
    icon: Atom,
    title: "Element Explorer",
    desc: "Search and filter all elements by family, phase, and properties. Compare atomic data side by side at a glance.",
    href: "/elements",
    accent: "text-emerald",
  },
];

const stats = [
  { value: "118", label: "Elements" },
  { value: "6", label: "Learning modules" },
  { value: "100%", label: "Interactive" },
];

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 bg-radial-glow aurora" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border-bright bg-surface/60 text-xs font-mono text-cyan mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive chemistry, beautifully visualized
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              The periodic table,{" "}
              <span className="gradient-text text-glow-violet">reimagined</span>.
            </h1>
            <p className="mt-6 text-lg text-ink-muted max-w-xl leading-relaxed">
              Chemistry Atlas turns the building blocks of matter into an
              explorable universe. Learn atomic structure, bonding, reactions
              and more — through an interface designed to make you curious.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/periodic-table"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan text-void font-semibold hover:bg-cyan/90 transition-all glow-cyan"
              >
                Explore the table
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/topics"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border-bright bg-surface/60 font-semibold hover:bg-surface transition-colors"
              >
                Start learning
              </Link>
            </div>

            <div className="mt-14 flex gap-10">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-bold font-mono gradient-text">
                    {s.value}
                  </div>
                  <div className="text-sm text-ink-faint mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-square max-w-lg mx-auto w-full">
            <AtomVisual className="w-full h-full" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="glass rounded-2xl p-7 transition-all hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-2 border border-border-bright grid place-items-center mb-5">
                <f.icon className={`w-6 h-6 ${f.accent}`} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{f.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-cyan opacity-0 group-hover:opacity-100 transition-opacity">
                Open <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="relative glass rounded-3xl p-12 sm:p-16 overflow-hidden text-center">
          <div className="absolute inset-0 bg-radial-glow opacity-60" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Ready to see chemistry differently?
            </h2>
            <p className="mt-4 text-ink-muted max-w-xl mx-auto">
              No sign-up. No clutter. Just the elements and the ideas that
              connect them — waiting to be explored.
            </p>
            <Link
              href="/periodic-table"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-cyan text-void font-semibold hover:bg-cyan/90 transition-all glow-cyan"
            >
              Launch the atlas <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

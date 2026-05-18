# Chemistry Atlas

An interactive chemistry learning platform — explore the periodic table, study
guided modules, and dive into every one of the 118 elements through a dark,
sci-fi inspired interface.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4** (custom dark sci-fi design system)
- **Framer Motion** for animation
- **lucide-react** icons

## Features

- **Interactive periodic table** — all 118 elements, color-coded by family,
  searchable and filterable, with a slide-over detail panel.
- **Element explorer** — card grid with search + phase/family filters.
- **Element profiles** — full per-element pages with properties, electron
  configuration, discovery, and real-world uses.
- **Two guided courses** — General Chemistry 1 (11 modules, fully written) and
  General Chemistry 2 (10 modules, structure mapped, content in progress),
  organized into a prerequisite-aware learning path with GC1/GC2 tabs and
  per-device progress tracking.
- **Intuition-first lessons** — every section is a ramp: a plain-language
  analogy, then the precise version, a key equation, a worked example, an
  optional collapsible "Go deeper" for above-GC1 depth, and a checkpoint
  question. Each module ends with an 8-question quiz.

## Curriculum

**GC1 (built):** Matter & Measurement · Atoms & Isotopes · Electronic Structure
· Periodic Trends · Chemical Bonding · Molecular Shapes · Nomenclature ·
Stoichiometry · Reactions in Solution · Gases · Thermochemistry

**GC2 (structure locked, content pending):** Intermolecular Forces · Solutions &
Colligative Properties · Kinetics · Equilibrium · Acids & Bases · Aqueous
Equilibria · Thermodynamics · Electrochemistry · Nuclear · Organic

See [`DESIGN.md`](./DESIGN.md) for the pedagogy and curriculum rationale.

## Project structure

```
src/
  app/                  # routes (/, /periodic-table, /elements, /topics)
  components/            # UI components (PeriodicTable, GoDeeper, quizzes, nav)
  data/
    elements.ts          # 118 elements
    curriculum.ts        # GC1/GC2 units, sequencing, prerequisites
    topics/              # one file per lesson module + types.ts + index.ts
  lib/                   # category metadata, icon maps, progress, utils
```

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

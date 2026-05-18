# Chemistry Atlas — Curriculum & Lesson Design

> Status: **proposed, awaiting approval**. Design-first; build follows approval.
> Decisions locked with the user (2026-05-18): intuition-first layered pedagogy ·
> standard GC1/GC2 boundary · design before build.

---

## 1. The pedagogy problem we're fixing

Current modules state facts densely like a textbook reference. Example: the
atomic-structure module goes from "what is a proton" to *four quantum numbers,
mₗ orientation, Pauli formalism, Aufbau/Hund* within two sections. It is
accurate but it does not **teach** — no intuition, no scaffolding, no practice,
and GC2-level formalism sits inline in a GC1 lesson.

### New lesson shape — every section is layered

Each section walks the learner up a ramp:

1. **Intuition** — plain language + a concrete analogy. The "why it feels true"
   before any jargon. This is the prominent block.
2. **The precise version** — the formal definition/statement, clearly marked as
   the rigorous restatement of the intuition above.
3. **Key equation** (optional) — highlighted, with every symbol named.
4. **Worked example** (optional) — a prompt + a step-by-step solution, not just
   a stated fact.
5. **Go deeper** (optional, collapsed by default) — advanced/edge material that
   is *above* GC1 level (e.g. the four quantum numbers, hybridization detail).
   Keeps the main flow at true GC1 level; the curious can expand it.
6. **Checkpoint** (optional) — one active-recall question to close the section.

Each module also gets a one-line **Big Idea** ("if you remember one thing…")
and an end-of-module **quiz** (6–8 questions).

---

## 2. Content data model (new schema)

Replaces the current `LessonSection`/`Topic` types. One schema, one source of
truth (see §4 architecture).

```ts
interface QuizQuestion {
  question: string;
  options: string[];          // 3–4 choices
  correctIndex: number;
  explanation: string;        // a teaching moment, not just "correct"
}

interface WorkedExample {
  prompt: string;
  solution: string;           // step-by-step; \n\n between steps
}

interface LessonSection {
  heading: string;
  intuition: string;          // plain-language + analogy (always present)
  formal: string;             // the precise restatement (always present)
  keyEquation?: string;
  workedExample?: WorkedExample;
  goDeeper?: { heading: string; body: string };  // collapsed, > GC1 level
  checkpoint?: QuizQuestion;
}

interface Topic {
  slug: string;
  course: "gc1" | "gc2";      // NEW — drives filtering & the GC1/GC2 split
  title: string;
  tagline: string;
  icon: string;
  accent: "cyan" | "violet" | "amber" | "emerald" | "rose";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estMinutes: number;
  bigIdea: string;            // NEW — one-sentence anchor
  overview: string;
  sections: LessonSection[];
  keyTerms: { term: string; definition: string }[];
  quiz: QuizQuestion[];       // 6–8
}
```

---

## 3. Curriculum

### GC1 — General Chemistry 1 (build now, intuition-first)

11 modules · 5 units · standard US GC1 line.

| # | Unit | Module | Core content |
|---|------|--------|--------------|
| 1 | **U1 Foundations of Matter** | Matter, Measurement & Change | states & classification of matter, physical vs chemical change, SI units, sig figs, dimensional analysis |
| 2 | | Atoms, Isotopes & the Periodic Table | atomic theory (brief), subatomic particles, atomic/mass number, isotopes, ions, periodic-table layout & families |
| 3 | **U2 Electrons & Periodicity** | Electronic Structure of Atoms | light & quantized energy (intuition), Bohr → orbitals, shells/subshells, electron configuration, valence electrons · *quantum numbers → Go deeper* |
| 4 | | Periodic Trends | effective nuclear charge intuition, atomic radius, ionization energy, electron affinity, electronegativity |
| 5 | **U3 Compounds & Bonding** | Chemical Bonding | ionic vs covalent, octet rule, Lewis structures, bond polarity |
| 6 | | Molecular Shapes | VSEPR geometry, molecular polarity, why shape matters · *hybridization → Go deeper* |
| 7 | | Naming Compounds & Formulas | ionic/covalent/acid nomenclature, formula writing |
| 8 | **U4 Reactions & Stoichiometry** | The Mole & Stoichiometry | mole concept, molar mass, balancing equations, mole ratios, limiting reactant, % yield, empirical/molecular formulas |
| 9 | | Reactions in Solution | solubility rules, precipitation, acid–base & redox reaction *types*, molarity, dilution, intro titration |
| 10 | **U5 Gases & Energy** | Gases | pressure, gas laws, ideal gas law, kinetic-molecular theory (intuition), partial pressures, gas stoichiometry |
| 11 | | Thermochemistry | energy/heat/work, enthalpy, calorimetry, Hess's law, enthalpy of formation |

Prerequisite chain: 1→2→3→4→5→{6,7}, 5→8→9, 8→10, 8→11.

### GC2 — General Chemistry 2 (structure only; content later)

10–11 modules · 4–5 units. Outline locked now so curriculum/sequencing code is
built once; module bodies are written in a later phase.

| Unit | Modules |
|------|---------|
| **U6 States of Matter & Solutions** | Intermolecular Forces, Liquids & Solids · Solutions & Colligative Properties |
| **U7 Kinetics & Equilibrium** | Chemical Kinetics · Chemical Equilibrium |
| **U8 Acids, Bases & Aqueous Equilibria** | Acids & Bases (pH, strength) · Buffers, Titrations & Solubility Equilibria |
| **U9 Thermodynamics & Electrochemistry** | Chemical Thermodynamics (entropy, Gibbs) · Electrochemistry |
| **U10 Special Topics** | Nuclear Chemistry · Organic Chemistry Foundations · *(optional)* Coordination Compounds |

GC2 prerequisites bridge from GC1 (e.g. Kinetics requires Stoichiometry;
Acids/Bases requires Reactions in Solution + Equilibrium).

---

## 4. Architecture cleanup

Today there are **two parallel content systems** and the build is broken:

- `src/data/topics.ts` — 823-line flat file, all 13 old topics, no quizzes —
  this is what the app actually imports.
- `src/data/topics/*.ts` — 3 richer files (atomic-structure, periodic-trends,
  chemical-bonding) with quiz/checkpoint — orphaned, never wired in.
- `page.tsx` already references `topic.quiz` / `section.checkpoint`, which the
  flat file's types don't have → `tsc` fails.

**Decision: one system.**

- Keep the per-topic-file approach: `src/data/topics/<slug>.ts`, each exporting
  a `Topic` using the §2 schema.
- `src/data/topics/types.ts` holds the schema. `src/data/topics/index.ts`
  imports every module, exports `topics: Topic[]` and helpers.
- **Delete** the flat `src/data/topics.ts` and the duplicate `Topic` type.
- Rewrite `curriculum.ts` to the §3 GC1 units, tag each entry's course; GC2
  entries are listed (titles + prereqs) and render as "Coming soon" until their
  module file lands.
- Migrate the 3 existing rich files into the new layered schema (their dense
  bodies split into `intuition` + `formal`, with above-GC1 bits moved to
  `goDeeper`). Then author the remaining 8 GC1 modules.

### Lesson page render changes (`app/topics/[slug]/page.tsx`)

- Big Idea callout under the title.
- Per section: Intuition (prominent) → "The precise version" (subtler) → key
  equation → worked example (styled, prompt/solution) → **Go deeper**
  accordion (collapsed) → checkpoint.
- Topics list + learning path filter/group by `course` (GC1 vs GC2 tabs).
- Keep the existing sci-fi design system; no visual-language change, just new
  section components.

---

## 5. Build sequence (after approval)

1. Schema + architecture: new `types.ts`, `index.ts`, delete flat file, fix
   build (green `tsc`).
2. Rewrite `curriculum.ts` (GC1 units + GC2 outline, `course` tags).
3. Update lesson page + topics list for the layered render and GC1/GC2 tabs.
4. Migrate the 3 existing modules to the layered intuition-first format.
5. Author the remaining 8 GC1 modules (parallelized) to the same bar.
6. GC2 module bodies — separate later session.

Open question for approval: any GC1 module you want reordered, merged, split,
or scoped differently before I build?

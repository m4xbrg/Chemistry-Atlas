import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { elements } from "@/data/elements";
import { categoryMeta } from "@/lib/categories";

export function generateStaticParams() {
  return elements.map((e) => ({ symbol: e.symbol }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;
  const el = elements.find((e) => e.symbol === symbol);
  return {
    title: el ? `${el.name} (${el.symbol}) — Chemistry Atlas` : "Element",
    description: el?.summary,
  };
}

function Field({
  label,
  value,
  unit,
}: {
  label: string;
  value: string | number | null;
  unit?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface/50 px-4 py-3">
      <div className="text-[11px] uppercase tracking-wide text-ink-faint">
        {label}
      </div>
      <div className="font-mono text-lg mt-1">
        {value === null || value === undefined || value === ""
          ? "—"
          : value}
        {value !== null && value !== undefined && value !== "" && unit ? (
          <span className="text-sm text-ink-faint ml-1">{unit}</span>
        ) : null}
      </div>
    </div>
  );
}

export default async function ElementPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;
  const el = elements.find((e) => e.symbol === symbol);
  if (!el) notFound();
  const m = categoryMeta[el.category];

  return (
    <div className="relative">
      <div
        className="absolute inset-x-0 top-0 h-80 pointer-events-none"
        style={{
          background: `linear-gradient(180deg, ${m.color}1f, transparent)`,
        }}
      />
      <div className="relative mx-auto max-w-5xl px-6 py-12">
        <Link
          href="/periodic-table"
          className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to table
        </Link>

        <div className="flex flex-col sm:flex-row gap-8 items-start">
          <div
            className="grid place-items-center w-36 h-36 rounded-2xl border shrink-0"
            style={{
              color: m.color,
              borderColor: m.color + "66",
              background: m.color + "12",
            }}
          >
            <span className="text-6xl font-bold">{el.symbol}</span>
            <span className="font-mono text-xs mt-1 text-ink-faint">
              {el.atomicNumber}
            </span>
          </div>
          <div>
            <span
              className="text-xs px-2.5 py-1 rounded-full border"
              style={{ color: m.color, borderColor: m.color + "55" }}
            >
              {m.label}
            </span>
            <h1 className="text-5xl font-bold tracking-tight mt-3">
              {el.name}
            </h1>
            <p className="mt-4 text-ink-muted leading-relaxed max-w-2xl">
              {el.summary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-12">
          <Field label="Atomic mass" value={el.atomicMass} unit="u" />
          <Field label="Phase (STP)" value={el.phase} />
          <Field label="Group" value={el.group} />
          <Field label="Period" value={el.period} />
          <Field label="Block" value={el.block} />
          <Field label="Electronegativity" value={el.electronegativity} />
          <Field label="Atomic radius" value={el.atomicRadius} unit="pm" />
          <Field
            label="Ionization energy"
            value={el.ionizationEnergy}
            unit="kJ/mol"
          />
          <Field label="Density" value={el.density} unit="g/cm³" />
          <Field label="Melting point" value={el.meltingPoint} unit="K" />
          <Field label="Boiling point" value={el.boilingPoint} unit="K" />
          <Field
            label="Oxidation states"
            value={el.oxidationStates.join(", ")}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <div className="glass rounded-2xl p-6">
            <h2 className="font-semibold mb-3">Electron configuration</h2>
            <div className="font-mono text-sm rounded-lg bg-surface/60 border border-border px-4 py-3">
              {el.electronConfiguration}
            </div>
            <div className="font-mono text-sm text-ink-faint mt-2">
              {el.electronConfigurationShort}
            </div>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="font-semibold mb-3">Discovery</h2>
            <p className="text-sm text-ink-muted">
              First identified by{" "}
              <span className="text-ink">{el.discoveredBy}</span> in{" "}
              <span className="text-ink">{el.yearDiscovered}</span>.
            </p>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 mt-6">
          <h2 className="font-semibold mb-4">Real-world uses</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {el.uses.map((u) => (
              <li
                key={u}
                className="text-sm text-ink-muted flex items-start gap-2.5"
              >
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: m.color }}
                />
                {u}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

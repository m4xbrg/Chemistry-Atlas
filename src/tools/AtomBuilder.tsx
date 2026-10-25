import { useMemo, useState } from "react";
import { Atom, Minus, Plus, RotateCcw } from "lucide-react";
import { ToolCard } from "../components/ToolCard";

const elements = [
  { atomicNumber: 1, symbol: "H", name: "Hydrogen", averageMass: 1.008 },
  { atomicNumber: 2, symbol: "He", name: "Helium", averageMass: 4.003 },
  { atomicNumber: 3, symbol: "Li", name: "Lithium", averageMass: 6.94 },
  { atomicNumber: 4, symbol: "Be", name: "Beryllium", averageMass: 9.012 },
  { atomicNumber: 5, symbol: "B", name: "Boron", averageMass: 10.81 },
  { atomicNumber: 6, symbol: "C", name: "Carbon", averageMass: 12.011 },
  { atomicNumber: 7, symbol: "N", name: "Nitrogen", averageMass: 14.007 },
  { atomicNumber: 8, symbol: "O", name: "Oxygen", averageMass: 15.999 },
  { atomicNumber: 9, symbol: "F", name: "Fluorine", averageMass: 18.998 },
  { atomicNumber: 10, symbol: "Ne", name: "Neon", averageMass: 20.18 },
  { atomicNumber: 11, symbol: "Na", name: "Sodium", averageMass: 22.99 },
  { atomicNumber: 12, symbol: "Mg", name: "Magnesium", averageMass: 24.305 },
  { atomicNumber: 13, symbol: "Al", name: "Aluminum", averageMass: 26.982 },
  { atomicNumber: 14, symbol: "Si", name: "Silicon", averageMass: 28.085 },
  { atomicNumber: 15, symbol: "P", name: "Phosphorus", averageMass: 30.974 },
  { atomicNumber: 16, symbol: "S", name: "Sulfur", averageMass: 32.06 },
  { atomicNumber: 17, symbol: "Cl", name: "Chlorine", averageMass: 35.45 },
  { atomicNumber: 18, symbol: "Ar", name: "Argon", averageMass: 39.948 },
  { atomicNumber: 19, symbol: "K", name: "Potassium", averageMass: 39.098 },
  { atomicNumber: 20, symbol: "Ca", name: "Calcium", averageMass: 40.078 },
];

const shellCapacities = [2, 8, 8, 2];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function formatCharge(charge: number) {
  if (charge === 0) {
    return "neutral";
  }

  const magnitude = Math.abs(charge);
  return `${magnitude === 1 ? "" : magnitude}${charge > 0 ? "+" : "-"}`;
}

function getShells(electrons: number) {
  let remaining = electrons;

  return shellCapacities.map((capacity, index) => {
    const count = Math.min(remaining, capacity);
    remaining -= count;
    return {
      label: `Shell ${index + 1}`,
      count,
      capacity,
    };
  });
}

interface ParticleControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

function ParticleControl({ label, value, min, max, onChange }: ParticleControlProps) {
  const setClampedValue = (nextValue: number) => onChange(clamp(nextValue, min, max));

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={`atom-${label}`} className="text-sm font-semibold text-slate-800">
          {label}
        </label>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setClampedValue(value - 1)}
            disabled={value <= min}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
            aria-label={`Decrease ${label.toLowerCase()}`}
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <input
            id={`atom-${label}`}
            value={value}
            min={min}
            max={max}
            type="number"
            onChange={(event) => setClampedValue(Number.parseInt(event.target.value, 10) || min)}
            className="h-8 w-14 rounded-lg border border-slate-300 bg-white px-2 text-center text-sm font-semibold text-slate-950 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
          <button
            type="button"
            onClick={() => setClampedValue(value + 1)}
            disabled={value >= max}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
            aria-label={`Increase ${label.toLowerCase()}`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <input
        value={value}
        min={min}
        max={max}
        type="range"
        onChange={(event) => setClampedValue(Number.parseInt(event.target.value, 10))}
        className="mt-3 w-full accent-teal-700"
        aria-label={`${label} slider`}
      />
      <div className="mt-1 flex justify-between text-xs font-medium text-slate-500">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export function AtomBuilder() {
  const [protons, setProtons] = useState(6);
  const [neutrons, setNeutrons] = useState(6);
  const [electrons, setElectrons] = useState(6);

  const atom = useMemo(() => {
    const element = elements.find((item) => item.atomicNumber === protons) ?? elements[0];
    const massNumber = protons + neutrons;
    const charge = protons - electrons;
    const shells = getShells(electrons);
    const filledElectrons = shells.reduce((total, shell) => total + shell.count, 0);

    return {
      element,
      massNumber,
      charge,
      chargeLabel: formatCharge(charge),
      isotopeName: `${element.name}-${massNumber}`,
      shells,
      unshownElectrons: electrons - filledElectrons,
    };
  }, [electrons, neutrons, protons]);

  const reset = () => {
    setProtons(6);
    setNeutrons(6);
    setElectrons(6);
  };

  return (
    <ToolCard
      title="Atom Builder"
      description="Adjust protons, neutrons, and electrons to identify elements, isotopes, ions, and electron shells."
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="space-y-3">
          <ParticleControl label="Protons" value={protons} min={1} max={20} onChange={setProtons} />
          <ParticleControl label="Neutrons" value={neutrons} min={0} max={24} onChange={setNeutrons} />
          <ParticleControl label="Electrons" value={electrons} min={0} max={20} onChange={setElectrons} />
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <Atom className="h-4 w-4 text-teal-700" aria-hidden="true" />
            Live atom
          </div>

          <div className="mt-4 flex aspect-square items-center justify-center rounded-full border border-teal-100 bg-white p-5">
            <div className="relative flex h-full w-full items-center justify-center">
              <div className="absolute h-full w-full rounded-full border border-dashed border-slate-300" />
              <div className="absolute h-3/4 w-3/4 rounded-full border border-dashed border-slate-200" />
              <div className="absolute h-1/2 w-1/2 rounded-full border border-dashed border-slate-200" />
              <div className="z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-teal-700 text-white shadow-sm shadow-teal-950/20">
                <span className="text-3xl font-semibold">{atom.element.symbol}</span>
                <span className="text-xs font-semibold">{atom.massNumber}</span>
              </div>
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-lg bg-white px-3 py-2">
              <dt className="text-xs font-medium text-slate-500">Element</dt>
              <dd className="font-semibold text-slate-950">{atom.element.name}</dd>
            </div>
            <div className="rounded-lg bg-white px-3 py-2">
              <dt className="text-xs font-medium text-slate-500">Charge</dt>
              <dd className="font-semibold text-slate-950">{atom.chargeLabel}</dd>
            </div>
            <div className="rounded-lg bg-white px-3 py-2">
              <dt className="text-xs font-medium text-slate-500">Isotope</dt>
              <dd className="font-semibold text-slate-950">{atom.isotopeName}</dd>
            </div>
            <div className="rounded-lg bg-white px-3 py-2">
              <dt className="text-xs font-medium text-slate-500">Avg. mass</dt>
              <dd className="font-semibold text-slate-950">{atom.element.averageMass} amu</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Identity</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Atomic number {protons} identifies {atom.element.name}. Changing protons changes the element.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Mass</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Mass number {atom.massNumber} comes from {protons} protons + {neutrons} neutrons.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Charge</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Charge is protons - electrons: {protons} - {electrons} = {atom.charge}.
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3">
        <p className="text-sm font-semibold text-slate-800">Electron shell model</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          {atom.shells.map((shell) => (
            <div key={shell.label} className="rounded-lg bg-slate-50 px-3 py-2">
              <p className="text-xs font-medium text-slate-500">{shell.label}</p>
              <p className="mt-1 text-sm font-semibold text-slate-950">
                {shell.count}/{shell.capacity}
              </p>
            </div>
          ))}
        </div>
        {atom.unshownElectrons > 0 && (
          <p className="mt-3 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2 text-sm text-amber-900">
            {atom.unshownElectrons} electron(s) are beyond this introductory shell display.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={reset}
        className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Reset
      </button>
    </ToolCard>
  );
}

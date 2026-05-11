import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { ToolCard } from "../components/ToolCard";

export function DensityCalculator() {
  const [mass, setMass] = useState("");
  const [volume, setVolume] = useState("");

  const density = useMemo(() => {
    const massValue = Number.parseFloat(mass);
    const volumeValue = Number.parseFloat(volume);

    if (!Number.isFinite(massValue) || !Number.isFinite(volumeValue) || volumeValue === 0) {
      return null;
    }

    return massValue / volumeValue;
  }, [mass, volume]);

  return (
    <ToolCard
      title="Density Calculator"
      description="Enter mass and volume to calculate density using d = m / V."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Mass</span>
          <div className="mt-1 flex rounded-lg border border-slate-300 bg-white focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100">
            <input
              value={mass}
              onChange={(event) => setMass(event.target.value)}
              type="number"
              min="0"
              step="any"
              className="min-h-11 w-full rounded-l-lg border-0 bg-transparent px-3 py-2 text-sm outline-none"
              placeholder="24.5"
            />
            <span className="inline-flex items-center border-l border-slate-200 px-3 text-sm text-slate-500">g</span>
          </div>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Volume</span>
          <div className="mt-1 flex rounded-lg border border-slate-300 bg-white focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100">
            <input
              value={volume}
              onChange={(event) => setVolume(event.target.value)}
              type="number"
              min="0"
              step="any"
              className="min-h-11 w-full rounded-l-lg border-0 bg-transparent px-3 py-2 text-sm outline-none"
              placeholder="7.10"
            />
            <span className="inline-flex items-center border-l border-slate-200 px-3 text-sm text-slate-500">mL</span>
          </div>
        </label>
      </div>

      <div className="mt-5 rounded-lg bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Calculator className="h-4 w-4 text-teal-700" aria-hidden="true" />
          Result
        </div>
        <p className="mt-2 text-2xl font-semibold text-slate-950">
          {density === null ? "Enter values" : `${density.toFixed(3)} g/mL`}
        </p>
      </div>
    </ToolCard>
  );
}

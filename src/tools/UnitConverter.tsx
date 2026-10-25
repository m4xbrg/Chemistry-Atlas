import { useMemo, useState } from "react";
import { ArrowRightLeft } from "lucide-react";
import { ToolCard } from "../components/ToolCard";

const conversions = [
  { id: "g-kg", label: "g to kg", from: "g", to: "kg", convert: (value: number) => value / 1000 },
  { id: "kg-g", label: "kg to g", from: "kg", to: "g", convert: (value: number) => value * 1000 },
  { id: "ml-l", label: "mL to L", from: "mL", to: "L", convert: (value: number) => value / 1000 },
  { id: "l-ml", label: "L to mL", from: "L", to: "mL", convert: (value: number) => value * 1000 },
  { id: "cm-m", label: "cm to m", from: "cm", to: "m", convert: (value: number) => value / 100 },
  { id: "m-cm", label: "m to cm", from: "m", to: "cm", convert: (value: number) => value * 100 },
  {
    id: "c-k",
    label: "degrees Celsius to K",
    from: "degrees Celsius",
    to: "K",
    convert: (value: number) => value + 273.15,
  },
  {
    id: "k-c",
    label: "K to degrees Celsius",
    from: "K",
    to: "degrees Celsius",
    convert: (value: number) => value - 273.15,
  },
];

export function UnitConverter() {
  const [value, setValue] = useState("");
  const [conversionId, setConversionId] = useState(conversions[0].id);

  const conversion = conversions.find((item) => item.id === conversionId) ?? conversions[0];
  const reverseConversion = conversions.find(
    (item) => item.from === conversion.to && item.to === conversion.from,
  );

  const converted = useMemo(() => {
    const numericValue = Number.parseFloat(value);
    if (!Number.isFinite(numericValue)) {
      return null;
    }

    return conversion.convert(numericValue);
  }, [conversion, value]);

  const swapConversion = () => {
    if (reverseConversion) {
      setConversionId(reverseConversion.id);
      if (converted !== null) {
        setValue(String(Number(converted.toFixed(6))));
      }
    }
  };

  return (
    <ToolCard
      title="Unit Converter"
      description="Convert common chemistry quantities with the same relationships used in dimensional analysis."
    >
      <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Value</span>
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            type="text"
            inputMode="decimal"
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            placeholder="Enter value"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Conversion</span>
          <select
            value={conversionId}
            onChange={(event) => setConversionId(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          >
            {conversions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <ArrowRightLeft className="h-4 w-4 text-teal-700" aria-hidden="true" />
          Result
        </div>
        <p className="mt-2 text-2xl font-semibold text-slate-950">
          {converted === null ? "Enter a value" : `${Number(converted.toFixed(6))} ${conversion.to}`}
        </p>
        <p className="mt-2 text-sm text-slate-500">
          {conversion.from} to {conversion.to}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={swapConversion}
          disabled={!reverseConversion}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        >
          <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
          Swap
        </button>
        <button
          type="button"
          onClick={() => setValue("")}
          className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Clear
        </button>
      </div>
    </ToolCard>
  );
}

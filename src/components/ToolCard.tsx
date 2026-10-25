import type { ReactNode } from "react";

interface ToolCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function ToolCard({ title, description, children }: ToolCardProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-semibold tracking-tight text-slate-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

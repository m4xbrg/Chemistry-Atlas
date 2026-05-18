import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative min-h-[70vh] grid place-items-center px-6">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="relative text-center">
        <div className="font-mono text-7xl font-bold gradient-text">404</div>
        <p className="mt-4 text-ink-muted">
          This element isn&apos;t on the table.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex px-6 py-3 rounded-xl bg-cyan text-void font-semibold hover:bg-cyan/90 transition-colors"
        >
          Back to the atlas
        </Link>
      </div>
    </div>
  );
}

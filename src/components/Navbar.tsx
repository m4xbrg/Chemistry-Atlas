"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Atom, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/periodic-table", label: "Periodic Table" },
  { href: "/topics", label: "Learn" },
  { href: "/elements", label: "Elements" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="relative grid place-items-center w-9 h-9 rounded-lg bg-surface-2 border border-border-bright pulse-ring">
            <Atom className="w-5 h-5 text-cyan" />
          </span>
          <span className="font-semibold text-lg tracking-tight">
            Chemistry<span className="gradient-text">Atlas</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "text-cyan bg-surface-2"
                    : "text-ink-muted hover:text-ink hover:bg-surface"
                )}
              >
                {l.label}
              </Link>
            );
          })}
          <Link
            href="/periodic-table"
            className="ml-3 px-4 py-2 rounded-lg text-sm font-semibold bg-cyan text-void hover:bg-cyan/90 transition-colors"
          >
            Start exploring
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-ink-muted"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border px-6 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-lg text-sm font-medium text-ink-muted hover:text-ink hover:bg-surface"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

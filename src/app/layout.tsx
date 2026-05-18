import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const sans = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chemistry Atlas — Interactive Chemistry Learning",
  description:
    "Explore the periodic table, master reactions, and learn chemistry through an interactive, beautifully designed platform.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border mt-24">
          <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-ink-faint">
            <span>
              <span className="gradient-text font-semibold">Chemistry Atlas</span>{" "}
              — built for curious minds.
            </span>
            <span className="font-mono text-xs">118 elements · interactive learning</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

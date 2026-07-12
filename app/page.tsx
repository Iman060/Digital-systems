import Image from "next/image";
import Dashboard from "@/components/Dashboard";
import ThemeToggle from "@/components/ThemeToggle";
import { getBlocksList } from "@/data/blocks";

export default function Home() {
  const blocks = getBlocksList();

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Header section */}
      <header className="border-b border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 dark:bg-blue-500 flex items-center justify-center text-white font-bold text-sm tracking-wider font-mono shadow-sm shadow-blue-500/30">
              DSD
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
                Digital System Design
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Midterm Prep Dashboard
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-800/40">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              12 core blocks
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main content area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight mb-2">
            Midterm Study Guide
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed">
            Review definitions, truth tables, gate-level schematics, and clean hand-writable Verilog code for all core digital hardware components.
          </p>
        </div>

        <Dashboard initialBlocks={blocks} />
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-900 py-6 mt-16 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            &copy; {new Date().getFullYear()} Digital Design Midterm Guide. Mobile-first design.
          </p>
          <div className="flex gap-4 text-xs font-semibold text-zinc-400 dark:text-zinc-500">
            <span>Next.js 16</span>
            <span>&bull;</span>
            <span>Tailwind v4</span>
            <span>&bull;</span>
            <span>React 19</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

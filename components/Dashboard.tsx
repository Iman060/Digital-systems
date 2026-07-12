"use client";

import { useState, useMemo } from "react";
import { BlockData } from "@/data/blocks";
import BlockCard from "./BlockCard";

interface DashboardProps {
  initialBlocks: BlockData[];
}

type Category = "all" | "combinational" | "sequential" | "programmable";

export default function Dashboard({ initialBlocks }: DashboardProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  // Determine categories of blocks
  const getBlockCategory = (abbr: string): Category => {
    const a = abbr.toUpperCase();
    if (a === "DFF" || a === "REGISTER" || a === "MAC") {
      return "sequential";
    }
    if (a === "FPGA") {
      return "programmable";
    }
    return "combinational";
  };

  const filteredBlocks = useMemo(() => {
    return initialBlocks.filter((block) => {
      const matchesSearch =
        block.name.toLowerCase().includes(search.toLowerCase()) ||
        block.abbr.toLowerCase().includes(search.toLowerCase()) ||
        block.definition.toLowerCase().includes(search.toLowerCase());

      const blockCategory = getBlockCategory(block.abbr);
      const matchesCategory =
        activeCategory === "all" || blockCategory === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [initialBlocks, search, activeCategory]);

  return (
    <div className="w-full">
      {/* Search and Filter Section */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-md mx-auto sm:mx-0">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400 dark:text-zinc-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search block, abbreviation or function..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-500"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 cursor-pointer"
              aria-label="Clear search"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
              </svg>
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 justify-center sm:justify-start">
          {(["all", "combinational", "sequential", "programmable"] as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all duration-200 capitalize cursor-pointer ${
                activeCategory === cat
                  ? "bg-zinc-900 border-zinc-900 text-white dark:bg-zinc-50 dark:border-zinc-50 dark:text-zinc-900 shadow-sm"
                  : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-850"
              }`}
            >
              {cat === "all" ? "All Blocks" : `${cat} logic`}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Cards */}
      {filteredBlocks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBlocks.map((block) => (
            <BlockCard key={block.slug} block={block} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-10 h-10 text-zinc-400 dark:text-zinc-600 mb-3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
            />
          </svg>
          <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">No blocks found</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1 max-w-xs">
            Try adjusting your search terms or filter selection.
          </p>
        </div>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "@/components/CopyButton";
import ThemeToggle from "@/components/ThemeToggle";
import { getBlockBySlug, getBlocksList } from "@/data/blocks";

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate static routes for the 12 blocks
export async function generateStaticParams() {
  const list = getBlocksList();
  return list.map((b) => ({
    slug: b.slug,
  }));
}

// Generate dynamic page metadata (required async params in Next.js 16)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const block = getBlockBySlug(slug);

  if (!block) {
    return {
      title: "Block Not Found | Digital Design Study Guide",
    };
  }

  return {
    title: `${block.name} (${block.abbr}) — Digital Design Study Guide`,
    description: block.definition,
  };
}

export default async function BlockPage({ params }: Props) {
  const { slug } = await params;
  const block = getBlockBySlug(slug);

  if (!block) {
    notFound();
  }

  const list = getBlocksList();
  const currentIndex = list.findIndex(
    (b) => b.slug.toLowerCase() === slug.toLowerCase()
  );
  const prevBlock = list[(currentIndex - 1 + list.length) % list.length];
  const nextBlock = list[(currentIndex + 1) % list.length];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Sticky/Fixed back bar */}
      <header className="sticky top-0 z-10 border-b border-zinc-200 dark:border-zinc-900 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-650 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
            Back Dashboard
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold tracking-wider text-zinc-400 dark:text-zinc-600 font-mono hidden sm:inline select-none">
              MIDTERM STUDY
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-blue-550 text-white dark:bg-blue-600 text-xs font-mono font-bold shadow-sm shadow-blue-500/20">
              {block.abbr}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 space-y-10">
        {/* Block Header */}
        <div>
          <h2 className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">
            Digital Logic Building Block
          </h2>
          <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight mt-1">
            {block.name} ({block.abbr})
          </h1>
        </div>

        {/* 1. Definition Section */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-2 select-none">
            <span className="text-blue-500 dark:text-blue-400 font-mono text-sm">
              01.
            </span>{" "}
            Definition
          </h2>
          <p className="text-zinc-700 dark:text-zinc-300 text-base leading-relaxed">
            {block.definition}
          </p>
        </section>

        {/* 2. Truth Table Section */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-2 select-none">
            <span className="text-blue-500 dark:text-blue-400 font-mono text-sm">
              02.
            </span>{" "}
            Truth Table
          </h2>
          <div className="w-full overflow-x-auto border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/50 shadow-sm scrollbar-thin">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-zinc-55/50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                  {block.truthTable.headers.map((header, idx) => (
                    <th
                      key={idx}
                      className="px-4 py-3 text-center font-extrabold text-zinc-700 dark:text-zinc-200 font-mono select-none"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-850">
                {block.truthTable.rows.map((row, rowIdx) => (
                  <tr
                    key={rowIdx}
                    className={
                      rowIdx % 2 === 0
                        ? "bg-white dark:bg-zinc-900/20"
                        : "bg-zinc-50/20 dark:bg-zinc-900/40"
                    }
                  >
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className="px-4 py-3.5 text-center text-zinc-655 dark:text-zinc-350 font-mono whitespace-nowrap"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Circuit / Gate Diagram Section */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-2 select-none">
            <span className="text-blue-500 dark:text-blue-400 font-mono text-sm">
              03.
            </span>{" "}
            Circuit / Gate Diagram
          </h2>
          <div className="flex items-center justify-center p-6 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/20 min-h-[160px] shadow-sm">
            {block.diagramSvg ? (
              <div
                dangerouslySetInnerHTML={{ __html: block.diagramSvg }}
                className="flex justify-center items-center w-full"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-center text-zinc-400 dark:text-zinc-600 py-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-10 h-10 stroke-zinc-350 dark:stroke-zinc-700"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                  />
                </svg>
                <span className="text-sm font-semibold text-zinc-400 dark:text-zinc-600">
                  Diagram coming soon
                </span>
              </div>
            )}
          </div>
        </section>

        {/* 4. Verilog Code Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2 select-none">
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
              <span className="text-blue-500 dark:text-blue-400 font-mono text-sm">
                04.
              </span>{" "}
              Verilog Implementation
            </h2>
            <CopyButton code={block.verilog} />
          </div>
          <div className="relative border border-zinc-800 rounded-xl bg-zinc-950 p-4 shadow-md font-mono text-xs sm:text-sm">
            <pre className="overflow-x-auto text-zinc-200 leading-relaxed scrollbar-thin select-all">
              <code>{block.verilog}</code>
            </pre>
          </div>
        </section>

        {/* Prev / Next Pagination Section */}
        <nav className="border-t border-zinc-200 dark:border-zinc-900 pt-8 mt-12">
          <div className="flex items-center justify-between gap-4">
            <Link
              href={`/block/${prevBlock.slug}`}
              className="flex-1 flex flex-col items-start gap-1 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900/30 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-all cursor-pointer group"
            >
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                  className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5 8.25 12l7.5-7.5"
                  />
                </svg>
                Previous
              </span>
              <span className="text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-200 font-sans group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                {prevBlock.name} ({prevBlock.abbr})
              </span>
            </Link>
            <Link
              href={`/block/${nextBlock.slug}`}
              className="flex-1 flex flex-col items-end gap-1 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900/30 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-all cursor-pointer group text-right"
            >
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                Next
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                  className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </span>
              <span className="text-xs sm:text-sm font-bold text-zinc-800 dark:text-zinc-200 font-sans group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                {nextBlock.name} ({nextBlock.abbr})
              </span>
            </Link>
          </div>
        </nav>
      </main>
    </div>
  );
}

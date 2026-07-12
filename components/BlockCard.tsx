import Link from "next/link";
import { BlockData } from "@/data/blocks";

interface BlockCardProps {
  block: BlockData;
}

export default function BlockCard({ block }: BlockCardProps) {
  // Let's assign technical highlight colors depending on the abbreviation
  const getColorClasses = (abbr: string) => {
    switch (abbr.toUpperCase()) {
      case "MUX":
        return "border-blue-100 hover:border-blue-500 bg-blue-50/10 dark:border-blue-900/50 dark:hover:border-blue-500 dark:bg-blue-950/10 text-blue-600 dark:text-blue-400";
      case "DEC":
        return "border-indigo-100 hover:border-indigo-500 bg-indigo-50/10 dark:border-indigo-900/50 dark:hover:border-indigo-500 dark:bg-indigo-950/10 text-indigo-600 dark:text-indigo-400";
      case "ENC":
        return "border-emerald-100 hover:border-emerald-500 bg-emerald-50/10 dark:border-emerald-900/50 dark:hover:border-emerald-500 dark:bg-emerald-950/10 text-emerald-600 dark:text-emerald-400";
      case "ALU":
        return "border-purple-100 hover:border-purple-500 bg-purple-50/10 dark:border-purple-900/50 dark:hover:border-purple-500 dark:bg-purple-950/10 text-purple-600 dark:text-purple-400";
      case "MAC":
        return "border-violet-100 hover:border-violet-500 bg-violet-50/10 dark:border-violet-900/50 dark:hover:border-violet-500 dark:bg-violet-950/10 text-violet-600 dark:text-violet-400";
      case "HA":
      case "FA":
        return "border-rose-100 hover:border-rose-500 bg-rose-50/10 dark:border-rose-900/50 dark:hover:border-rose-500 dark:bg-rose-950/10 text-rose-600 dark:text-rose-400";
      case "MUL":
      case "DIV":
        return "border-amber-100 hover:border-amber-500 bg-amber-50/10 dark:border-amber-900/50 dark:hover:border-amber-500 dark:bg-amber-950/10 text-amber-600 dark:text-amber-400";
      case "REGISTER":
      case "DFF":
        return "border-sky-100 hover:border-sky-500 bg-sky-50/10 dark:border-sky-900/50 dark:hover:border-sky-500 dark:bg-sky-950/10 text-sky-600 dark:text-sky-400";
      case "FPGA":
        return "border-cyan-100 hover:border-cyan-500 bg-cyan-50/10 dark:border-cyan-900/50 dark:hover:border-cyan-500 dark:bg-cyan-950/10 text-cyan-600 dark:text-cyan-400";
      default:
        return "border-zinc-100 hover:border-zinc-500 bg-zinc-50/10 dark:border-zinc-800 dark:hover:border-zinc-600 dark:bg-zinc-900/10 text-zinc-600 dark:text-zinc-400";
    }
  };

  const getBadgeColor = (abbr: string) => {
    switch (abbr.toUpperCase()) {
      case "MUX": return "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300";
      case "DEC": return "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300";
      case "ENC": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300";
      case "ALU": return "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300";
      case "MAC": return "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300";
      case "HA":
      case "FA": return "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300";
      case "MUL":
      case "DIV": return "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300";
      case "REGISTER":
      case "DFF": return "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300";
      case "FPGA": return "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300";
      default: return "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300";
    }
  };

  const colorClass = getColorClasses(block.abbr);
  const badgeClass = getBadgeColor(block.abbr);

  return (
    <Link
      href={`/block/${block.slug}`}
      className={`group flex flex-col justify-between p-5 min-h-[140px] rounded-xl border border-solid transition-all duration-300 hover:shadow-md cursor-pointer ${colorClass}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-bold tracking-wider ${badgeClass}`}>
            {block.abbr}
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-4 h-4 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-1 group-hover:text-current transition-colors">
          {block.name}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 line-clamp-2">
          {block.definition}
        </p>
      </div>
    </Link>
  );
}

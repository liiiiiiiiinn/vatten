"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Track } from "@/lib/types";

export default function TrackCard({ track, index }: { track: Track; index: number }) {
  const { meta } = track;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      className="flex flex-col bg-card border border-line rounded-md overflow-hidden h-full"
      style={{ borderLeft: `4px solid ${meta.color}` }}
    >
      <div className="flex flex-col gap-4 p-6 flex-1">
        <span
          className="text-[32px] font-light leading-none"
          style={{ color: meta.color }}
        >
          {meta.letter}
        </span>

        <h2 className="text-lg font-medium text-ink">{meta.name}</h2>

        <p className="text-sm text-muted leading-relaxed">{meta.description}</p>

        <div className="flex flex-col gap-1.5 mt-1">
          {meta.outputs.map((output) => (
            <div key={output} className="flex items-baseline gap-2 text-sm text-ink">
              <span
                className="inline-block h-1 w-1 rounded-full shrink-0 translate-y-[-2px]"
                style={{ backgroundColor: meta.color }}
              />
              <span>{output}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted mt-auto pt-2">
          {meta.stepCount} steg · {meta.estimate}
        </p>
      </div>

      <Link
        href={`/guide/${meta.id}`}
        className="block text-center text-sm font-medium py-3 border-t border-line transition-colors"
        style={{ color: meta.color }}
      >
        Välj detta spår →
      </Link>
    </motion.div>
  );
}

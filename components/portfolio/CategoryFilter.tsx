"use client";

import { motion } from "framer-motion";
import { categoryLabels, type PhotoCategory } from "@/lib/data/photos";
import { cn } from "@/lib/utils/cn";

export type FilterValue = PhotoCategory | "all";

const options: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  ...(Object.keys(categoryLabels) as PhotoCategory[]).map((k) => ({
    value: k,
    label: categoryLabels[k],
  })),
];

export function CategoryFilter({
  value,
  onChange,
}: {
  value: FilterValue;
  onChange: (v: FilterValue) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter work by category"
      className="flex flex-wrap gap-2"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative px-5 py-2.5 text-sm tracking-[0.12em] uppercase font-medium rounded-full transition-colors duration-500",
              active ? "text-cream" : "text-ink hover:text-accent-deep"
            )}
          >
            {active && (
              <motion.span
                layoutId="filter-pill"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 32,
                }}
                className="absolute inset-0 bg-ink rounded-full"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

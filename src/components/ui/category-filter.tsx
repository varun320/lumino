"use client";

import { cn } from "@/lib/utils";

type CategoryFilterProps = {
  categories: string[];
  activeCategory: string;
  onChange: (category: string) => void;
};

export function CategoryFilter({
  categories,
  activeCategory,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          aria-pressed={cat === activeCategory}
          className={cn(
            "neo-chip px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-semibold uppercase tracking-wider transition-all duration-150 cursor-pointer",
            cat === activeCategory
              ? "bg-charcoal text-warm-white shadow-[4px_4px_0_var(--color-charcoal)]"
              : "text-charcoal hover:bg-gold/45"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

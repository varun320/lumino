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
          className={cn(
            "px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium uppercase tracking-wider transition-colors duration-150 cursor-pointer",
            cat === activeCategory
              ? "bg-terracotta text-white"
              : "bg-sand text-charcoal hover:bg-gold/20"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

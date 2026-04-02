"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type QuantitySelectorProps = {
  quantity: number;
  onChange: (qty: number) => void;
  min?: number;
  max?: number;
};

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <button
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className={cn(
          "w-8 h-8 flex items-center justify-center border border-sand rounded-lg hover:border-terracotta transition-colors cursor-pointer",
          quantity <= min && "opacity-40 cursor-not-allowed hover:border-sand"
        )}
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-8 text-center text-sm font-medium tabular-nums">
        {quantity}
      </span>
      <button
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className={cn(
          "w-8 h-8 flex items-center justify-center border border-sand rounded-lg hover:border-terracotta transition-colors cursor-pointer",
          quantity >= max && "opacity-40 cursor-not-allowed hover:border-sand"
        )}
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}

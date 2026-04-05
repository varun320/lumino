"use client";

import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "default" | "lg";
  arrow?: boolean;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  children,
  variant = "primary",
  size = "default",
  arrow = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-wider cursor-pointer overflow-hidden group transition-all duration-200 border-2 border-charcoal",
        // Size
        size === "default" && "px-7 py-3 text-sm",
        size === "lg" && "px-9 py-4 text-sm",
        // Variants
        variant === "primary" &&
          "bg-terracotta text-charcoal shadow-[4px_4px_0_var(--color-charcoal)] hover:shadow-[6px_6px_0_var(--color-charcoal)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-[3px_3px_0_var(--color-charcoal)]",
        variant === "secondary" &&
          "bg-warm-white text-charcoal shadow-[4px_4px_0_var(--color-charcoal)] hover:bg-gold/40 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0",
        variant === "outline" &&
          "bg-transparent text-charcoal shadow-[4px_4px_0_var(--color-charcoal)] hover:bg-terracotta hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0",
        className
      )}
      {...props}
    >
      {/* Shine sweep on hover */}
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-linear-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {arrow && (
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
        )}
      </span>
    </button>
  );
}

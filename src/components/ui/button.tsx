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
        "relative inline-flex items-center justify-center gap-2 font-medium uppercase tracking-wider cursor-pointer overflow-hidden group transition-all duration-300",
        // Size
        size === "default" && "px-7 py-3 text-sm rounded-full",
        size === "lg" && "px-9 py-4 text-sm rounded-full",
        // Variants
        variant === "primary" &&
          "bg-terracotta text-white hover:shadow-[0_6px_24px_rgba(196,120,74,0.35)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[0_2px_8px_rgba(196,120,74,0.25)]",
        variant === "secondary" &&
          "bg-warm-white text-charcoal border border-sand hover:border-terracotta hover:text-terracotta hover:-translate-y-0.5 active:translate-y-0",
        variant === "outline" &&
          "bg-transparent text-terracotta border border-terracotta/40 hover:bg-terracotta hover:text-white hover:-translate-y-0.5 active:translate-y-0",
        className
      )}
      {...props}
    >
      {/* Shine sweep on hover */}
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {arrow && (
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
        )}
      </span>
    </button>
  );
}

"use client";

import { ScrollReveal } from "@/components/ui/scroll-reveal";

type ScentNotesProps = {
  scentNotes: {
    top: string[];
    heart: string[];
    base: string[];
  };
};

const tiers = [
  { key: "top" as const, label: "Top Notes" },
  { key: "heart" as const, label: "Heart Notes" },
  { key: "base" as const, label: "Base Notes" },
];

export function ScentNotes({ scentNotes }: ScentNotesProps) {
  return (
    <div className="flex flex-col gap-6">
      {tiers.map((tier, index) => (
        <ScrollReveal key={tier.key} delay={index * 0.1}>
          <div className="flex flex-col gap-2">
            <p className="text-[11px] uppercase tracking-[0.15em] text-stone font-medium">
              {tier.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {scentNotes[tier.key].map((note) => (
                <span
                  key={note}
                  className="px-3 py-1 bg-sand rounded-full text-sm text-charcoal"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}

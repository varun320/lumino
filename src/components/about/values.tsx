"use client";

import { Hand, Leaf, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { brandValues } from "@/data/brand";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Hand,
  Leaf,
  Sparkles,
};

export function Values() {
  return (
    <section className="bg-sand py-8 md:py-20 border-y-2 border-charcoal">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <ScrollReveal>
          <div className="neo-panel mx-auto max-w-2xl bg-warm-white p-5 md:p-8 text-center mb-6 md:mb-10">
            <p className="text-[11px] uppercase tracking-[0.35em] text-charcoal/55 font-semibold mb-3">
              Core values
            </p>
            <h2 className="font-heading text-2xl md:text-4xl text-charcoal">
            What We Stand For
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {brandValues.map((value, index) => {
            const Icon = iconMap[value.icon];
            return (
              <ScrollReveal key={value.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -4, rotate: -0.5 }}
                  transition={{ duration: 0.2 }}
                  className="neo-panel text-center bg-warm-white p-5 md:p-8 hover:shadow-[8px_8px_0_var(--color-charcoal)] transition-all duration-200"
                >
                  {Icon && (
                    <div className="w-12 h-12 bg-terracotta/15 border-2 border-charcoal flex items-center justify-center mx-auto mb-4 shadow-[4px_4px_0_var(--color-charcoal)]">
                      <Icon className="w-6 h-6 text-charcoal" />
                    </div>
                  )}
                  <h3 className="font-heading text-xl text-charcoal">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-stone text-sm leading-relaxed font-body">
                    {value.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { useStore } from "@/store";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { newsletterHeading, newsletterSubtext } from "@/data/brand";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const showToast = useStore((s) => s.showToast);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    showToast("Subscribed! Welcome to the Lumino Circle.");
    setEmail("");
  }

  return (
    <section className="bg-espresso py-12 md:py-28 relative z-10">
      <ScrollReveal>
        <div className="max-w-xl mx-auto px-4 md:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-white">
            {newsletterHeading}
          </h2>
          <p className="mt-4 text-white/60 font-body">
            {newsletterSubtext}
          </p>
          <form onSubmit={handleSubmit} className="mt-8 flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-5 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-terracotta transition-colors"
              required
            />
            <Button type="submit">
              Subscribe
            </Button>
          </form>
        </div>
      </ScrollReveal>
    </section>
  );
}

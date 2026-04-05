import Link from "next/link";
import { AboutHero } from "@/components/about/about-hero";
import { BrandStory } from "@/components/about/brand-story";
import { Values } from "@/components/about/values";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <BrandStory />
      <Values />

      {/* Closing CTA */}
      <section className="py-8 md:py-20 px-3 md:px-8">
        <ScrollReveal>
          <div className="neo-panel mx-auto max-w-3xl bg-warm-white p-6 md:p-10 text-center">
            <p className="text-[11px] uppercase tracking-[0.35em] text-charcoal/55 font-semibold mb-4">
              Final note
            </p>
            <p className="text-stone font-body mb-6 max-w-xl mx-auto">
              Ready to find your signature scent?
            </p>
            <Link href="/shop">
              <Button size="lg" arrow>
                Explore the Collection
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}

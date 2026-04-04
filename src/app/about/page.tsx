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
      <section className="py-8 md:py-20 text-center px-3 md:px-4">
        <ScrollReveal>
          <p className="text-stone font-body mb-4">
            Ready to find your signature scent?
          </p>
          <Link href="/shop">
            <Button size="lg" arrow>
              Explore the Collection
            </Button>
          </Link>
        </ScrollReveal>
      </section>
    </>
  );
}

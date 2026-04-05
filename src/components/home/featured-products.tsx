"use client";

import Link from "next/link";
import { getFeaturedProducts } from "@/lib/product-helpers";
import { ProductCard } from "@/components/product/product-card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="py-12 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
      <ScrollReveal>
        <h2 className="font-heading text-3xl md:text-4xl text-charcoal text-center">
          Curated Favorites
        </h2>
      </ScrollReveal>

      <div className="mt-8 md:mt-12 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {featured.map((product, index) => (
          <ScrollReveal key={product.id} delay={index * 0.1}>
            <ProductCard product={product} />
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.4} className="mt-6 md:mt-10 text-center">
        <Link
          href="/shop"
          className="inline-block text-terracotta text-sm uppercase tracking-wider font-medium hover:text-gold transition-colors duration-150 border-b border-terracotta/30 hover:border-gold/30 pb-1 cursor-pointer"
        >
          View All
        </Link>
      </ScrollReveal>
    </section>   
  );
}

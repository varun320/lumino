"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getProductsByCategory } from "@/lib/product-helpers";
import { ProductCard } from "@/components/product/product-card";
import { CategoryFilter } from "@/components/ui/category-filter";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const categories = ["all", "woody", "floral", "citrus", "herbal"];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const products = getProductsByCategory(activeCategory);

  return (
    <main className="py-10 md:py-28 px-3 md:px-8 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="neo-panel mb-6 md:mb-12 p-6 md:p-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.4em] text-charcoal/55 font-semibold mb-3">
            The collection
          </p>
          <h1 className="font-heading text-3xl md:text-5xl text-charcoal">
            Our Collection
          </h1>
          <p className="mt-2 md:mt-4 text-sm md:text-base text-stone font-body max-w-lg mx-auto">
            Each candle is hand-poured with intention. Find the scent that speaks to you.
          </p>
        </div>
      </ScrollReveal>

      <div className="neo-panel mb-6 md:mb-12 flex justify-center p-4 md:p-6">
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />
      </div>

      <motion.div
        layout
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}

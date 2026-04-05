"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "@/lib/product-helpers";
import { useStore } from "@/store";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { ScentNotes } from "@/components/product/scent-notes";
import { ProductCard } from "@/components/product/product-card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const product = getProductBySlug(params.slug);
  const [quantity, setQuantity] = useState(1);
  const addItem = useStore((s) => s.addItem);
  const showToast = useStore((s) => s.showToast);

  if (!product) {
    return (
      <div className="py-28 text-center">
        <h1 className="font-heading text-2xl text-charcoal">Product not found</h1>
        <Link href="/shop" className="mt-4 inline-block text-terracotta hover:text-gold transition-colors">
          Back to Shop
        </Link>
      </div>
    );
  }

  const related = getRelatedProducts(product);

  function handleAddToCart() {
    addItem(product!, quantity);
    showToast(`${product!.name} added to cart`);
    setQuantity(1);
  }

  return (
    <main className="py-6 md:py-20 px-3 md:px-8 max-w-7xl mx-auto">
      {/* Back link */}
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-stone hover:text-charcoal hover:gap-3 text-sm transition-all duration-200 mb-4 md:mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Collection
      </Link>

      {/* Product Hero */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative aspect-4/5 overflow-hidden rounded-3xl"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 8% 100%)" }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            className="object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-medium">
            {product.category}
          </p>
          <h1 className="font-heading text-2xl md:text-4xl text-charcoal mt-1 md:mt-2">
            {product.name}
          </h1>
          <p className="text-xl md:text-2xl text-terracotta font-medium mt-2 md:mt-3">
            {formatPrice(product.price)}
          </p>
          <p className="mt-3 md:mt-6 text-sm md:text-base text-stone leading-relaxed font-body">
            {product.description}
          </p>

          {/* Scent Notes */}
          <div className="mt-5 md:mt-8">
            <ScentNotes scentNotes={product.scentNotes} />
          </div>

          {/* Add to Cart */}
          <div className="mt-5 md:mt-8 flex items-center gap-4 md:gap-6">
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
            <Button onClick={handleAddToCart} className="flex-1" arrow>
              Add to Cart
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      <section className="mt-12 md:mt-32">
        <ScrollReveal>
          <h2 className="font-heading text-xl md:text-3xl text-charcoal text-center mb-6 md:mb-10">
            You May Also Like
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {related.map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 0.1}>
              <ProductCard product={p} />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}

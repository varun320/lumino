"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/shop/${product.slug}`} className="block">
      <motion.div
        layout
        whileHover={{ y: -6, rotate: -0.35 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="group neo-panel overflow-hidden bg-warm-white transition-all duration-300 cursor-pointer hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_var(--color-charcoal)]"
      >
        <div className="relative aspect-4/5 overflow-hidden border-b-2 border-charcoal">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/8 transition-colors duration-300" />
          <div className="absolute top-3 right-3 neo-chip w-9 h-9 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <ArrowUpRight className="w-4 h-4 text-charcoal" />
          </div>
        </div>
        <div className="p-3 md:p-5 bg-warm-white">
          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-terracotta font-semibold">
            {product.category}
          </p>
          <h3 className="font-heading text-sm md:text-lg text-charcoal mt-0.5 md:mt-1 group-hover:text-terracotta transition-colors duration-200 line-clamp-1">
            {product.name}
          </h3>
          <p className="text-stone font-semibold mt-1 md:mt-2 text-sm md:text-base">
            {formatPrice(product.price)}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}

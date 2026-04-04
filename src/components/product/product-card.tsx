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
    <Link href={`/shop/${product.slug}`}>
      <motion.div
        layout
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="group bg-warm-white rounded-2xl overflow-hidden hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-300 cursor-pointer"
      >
        <div className="relative aspect-4/5 overflow-hidden rounded-t-2xl">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-300" />
          <div className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-sm">
            <ArrowUpRight className="w-4 h-4 text-charcoal" />
          </div>
        </div>
        <div className="p-3 md:p-5">
          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-terracotta font-medium">
            {product.category}
          </p>
          <h3 className="font-heading text-sm md:text-lg text-charcoal mt-0.5 md:mt-1 group-hover:text-terracotta transition-colors duration-200 line-clamp-1">
            {product.name}
          </h3>
          <p className="text-stone font-medium mt-1 md:mt-2 text-sm md:text-base">
            {formatPrice(product.price)}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}

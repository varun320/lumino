"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, ShoppingBag, Plus, Minus } from "lucide-react";
import { useStore } from "@/store";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const items = useStore((s) => s.items);
  const removeItem = useStore((s) => s.removeItem);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const clearCart = useStore((s) => s.clearCart);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <main className="py-28 px-4 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-16 h-16 bg-sand rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-7 h-7 text-stone" />
          </div>
          <h1 className="font-heading text-3xl md:text-4xl text-charcoal">
            Your Cart is Empty
          </h1>
          <p className="mt-3 text-stone font-body max-w-md mx-auto">
            Looks like you haven&apos;t found your signature scent yet. Explore
            our collection to discover something special.
          </p>
          <div className="mt-8">
            <Link href="/shop">
              <Button size="lg" arrow>
                Browse Collection
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-3xl md:text-4xl text-charcoal mb-10"
      >
        Your Cart
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex gap-4 md:gap-6 bg-warm-white rounded-2xl p-4 group"
              >
                {/* Image */}
                <Link
                  href={`/shop/${item.product.slug}`}
                  className="relative w-24 h-28 md:w-28 md:h-32 shrink-0 overflow-hidden rounded-xl"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <Link
                      href={`/shop/${item.product.slug}`}
                      className="font-heading text-lg text-charcoal hover:text-terracotta transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-[11px] uppercase tracking-[0.15em] text-terracotta font-medium mt-0.5">
                      {item.product.category}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity */}
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center border border-sand rounded-lg hover:border-terracotta transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-sm font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        disabled={item.quantity >= 10}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center border border-sand rounded-lg hover:border-terracotta transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Price + Remove */}
                    <div className="flex items-center gap-4">
                      <p className="font-medium text-charcoal">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-stone hover:text-red-500 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <button
            onClick={clearCart}
            className="text-sm text-stone hover:text-charcoal transition-colors cursor-pointer mt-2"
          >
            Clear cart
          </button>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="bg-warm-white rounded-2xl p-6 sticky top-24">
            <h2 className="font-heading text-xl text-charcoal mb-6">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm font-body">
              <div className="flex justify-between text-stone">
                <span>
                  Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone">
                <span>Shipping</span>
                <span className="text-terracotta font-medium">Free</span>
              </div>
              <div className="border-t border-sand pt-3 flex justify-between font-medium text-charcoal text-base">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>

            <div className="mt-6">
              <Button className="w-full">Checkout</Button>
            </div>

            <Link
              href="/shop"
              className="block mt-4 text-center text-sm text-stone hover:text-terracotta transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

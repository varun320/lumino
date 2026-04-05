"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Flame } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";
import { MobileMenu } from "@/components/layout/mobile-menu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();
  const getTotalItems = useStore((s) => s.getTotalItems);
  const totalItems = getTotalItems();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-charcoal bg-warm-white/95 backdrop-blur-sm">
      <nav className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo with flame icon */}
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-lg tracking-[0.3em] text-charcoal hover:text-terracotta transition-colors"
        >
          <Flame className="w-4 h-4 text-terracotta" />
          LUMINO
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "neo-chip px-3 py-1 text-sm uppercase tracking-wider transition-all duration-150",
                pathname === link.href
                  ? "bg-terracotta text-charcoal"
                  : "text-charcoal hover:bg-gold/45"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link href="/cart" className="relative group neo-chip p-2">
            <ShoppingBag className="w-5 h-5 text-charcoal group-hover:text-terracotta transition-colors" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 min-w-4 h-4 px-1 bg-terracotta text-charcoal text-[10px] border border-charcoal flex items-center justify-center font-semibold"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden neo-chip p-2 text-charcoal cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}

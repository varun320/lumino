"use client";

import Link from "next/link";
import { Globe, MessageCircle, Mail } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-charcoal bg-sand/50 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="neo-panel flex flex-col md:flex-row justify-between items-center gap-6 p-6 md:p-8">
          {/* Logo */}
          <Link
            href="/"
            className="font-heading text-lg tracking-[0.3em] text-charcoal"
          >
            LUMINO
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="neo-chip px-3 py-1 text-charcoal text-sm transition-colors duration-150 hover:bg-gold/45"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="neo-chip p-2 hover:bg-gold/45 transition-colors cursor-pointer" aria-label="Lumino on Instagram">
              <Globe className="w-5 h-5 text-charcoal" />
            </a>
            <a href="mailto:hello@lumino.com" className="neo-chip p-2 hover:bg-gold/45 transition-colors cursor-pointer" aria-label="Email Lumino">
              <MessageCircle className="w-5 h-5 text-charcoal" />
            </a>
            <a href="mailto:support@lumino.com" className="neo-chip p-2 hover:bg-gold/45 transition-colors cursor-pointer" aria-label="Lumino support email">
              <Mail className="w-5 h-5 text-charcoal" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-2 text-center">
          <p className="text-charcoal/70 text-xs font-medium uppercase tracking-[0.14em]">
            &copy; 2026 Lumino. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

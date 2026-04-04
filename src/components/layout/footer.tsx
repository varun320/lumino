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
    <footer className="bg-espresso py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="font-heading text-lg tracking-[0.3em] text-white"
          >
            LUMINO
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/50 hover:text-white text-sm transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <Globe className="w-5 h-5 text-white/50 hover:text-white transition-colors cursor-pointer" />
            <MessageCircle className="w-5 h-5 text-white/50 hover:text-white transition-colors cursor-pointer" />
            <Mail className="w-5 h-5 text-white/50 hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center">
          <p className="text-white/30 text-xs">
            &copy; 2026 Lumino. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

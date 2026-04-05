"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const namespace = pathname === "/" ? "home" : pathname.split("/")[1] || "page";

  return (
    <motion.div
      key={pathname}
      data-barba="container"
      data-barba-namespace={namespace}
      initial={{ opacity: 0, y: 26, scale: 0.985, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.52, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative"
    >
      <motion.span
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-0 top-0 z-40 h-1 w-full origin-left bg-charcoal"
      />
      {children}
    </motion.div>
  );
}

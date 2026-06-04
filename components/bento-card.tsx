"use client";

import { motion } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Variants } from "framer-motion";

type BentoCardProps = ComponentPropsWithoutRef<typeof motion.article> & {
  children: ReactNode;
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

export function BentoCard({ children, className = "", ...props }: BentoCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`grain group relative rounded-lg border border-white/10 bg-white/[0.055] shadow-glow backdrop-blur-xl ${className}`}
      {...props}
    >
      <span className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-br from-teal-300/0 via-white/0 to-indigo-300/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:from-teal-300/10 group-hover:to-indigo-300/10" />
      <span className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/0 transition group-hover:ring-teal-200/30" />
      <section className="relative z-10 h-full">{children}</section>
    </motion.article>
  );
}

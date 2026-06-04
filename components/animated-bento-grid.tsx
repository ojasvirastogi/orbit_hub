"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { Variants } from "framer-motion";

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.04
    }
  }
};

export function AnimatedBentoGrid({ children }: { children: ReactNode }) {
  return (
    <motion.section
      aria-label="Student dashboard"
      className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
      variants={gridVariants}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.section>
  );
}

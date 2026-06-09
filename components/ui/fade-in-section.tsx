"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type FadeInSectionProps = HTMLMotionProps<"section"> & {
  children: React.ReactNode;
  delay?: number;
};

export function FadeInSection({ children, className, delay = 0, ...props }: FadeInSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.section>
  );
}

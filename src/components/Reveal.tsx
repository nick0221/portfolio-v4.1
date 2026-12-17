"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type Tag = "div" | "li" | "article";

/**
 * Scroll reveal via framer-motion: fades and rises once, when the element is
 * ~20% into the viewport. Keeps the semantic tag (`div` by default).
 */
export function Reveal({
  as = "div",
  delay = 0,
  ...rest
}: HTMLMotionProps<"div"> & { as?: Tag; delay?: number }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      initial={reduce ? undefined : { opacity: 0, y: 18 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1], delay }}
      {...rest}
    />
  );
}

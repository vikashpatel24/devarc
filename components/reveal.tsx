"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  /** Delay (s) before animation starts. */
  delay?: number;
  /** Distance (px) the element slides up from. */
  y?: number;
  /** Optional wrapper className. */
  className?: string;
  /** Render as a different element. Defaults to a div. */
  as?: "div" | "section" | "article" | "header" | "li";
};

/**
 * Subtle scroll-reveal wrapper: fades in and slides up just before entering
 * the viewport. Triggers once. Respects `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  const variants: Variants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        delay,
      },
    },
  };

  const commonProps = {
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, margin: "-100px" },
    variants,
    className,
  };

  switch (as) {
    case "section":
      return <motion.section {...commonProps}>{children}</motion.section>;
    case "article":
      return <motion.article {...commonProps}>{children}</motion.article>;
    case "header":
      return <motion.header {...commonProps}>{children}</motion.header>;
    case "li":
      return <motion.li {...commonProps}>{children}</motion.li>;
    default:
      return <motion.div {...commonProps}>{children}</motion.div>;
  }
}

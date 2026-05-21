"use client";

import * as React from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { motion } from "framer-motion";

type AnimatedNumberProps = {
  value: number;
  /** Optional fixed digits after decimal point. */
  decimals?: number;
  /** Animation duration in seconds. */
  duration?: number;
  /** Optional prefix rendered before the number (e.g. "₹"). */
  prefix?: string;
  /** Optional suffix rendered after the number (e.g. "+"). */
  suffix?: string;
  className?: string;
};

/**
 * Counts up from 0 to `value` once the element scrolls into view.
 * Respects `prefers-reduced-motion`.
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  duration = 1.2,
  prefix = "",
  suffix = "",
  className,
}: AnimatedNumberProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const prefersReduced = useReducedMotion();

  const motionValue = useMotionValue(prefersReduced ? value : 0);
  const display = useTransform(motionValue, (latest) => {
    const n = decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString();
    return `${prefix}${n}${suffix}`;
  });

  React.useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      motionValue.set(value);
      return;
    }
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [inView, value, duration, prefersReduced, motionValue]);

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  );
}

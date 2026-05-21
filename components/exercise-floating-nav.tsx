"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Neighbor = {
  slug: string;
  name: string;
};

type ExerciseFloatingNavProps = {
  prev: Neighbor;
  next: Neighbor;
};

/**
 * Floating bottom-right prev/next nav for exercise detail pages.
 * Slides in after the user scrolls past ~50vh.
 */
export function ExerciseFloatingNav({ prev, next }: ExerciseFloatingNavProps) {
  const [visible, setVisible] = React.useState(false);
  const prefersReduced = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-40 hidden md:block"
        >
          <div className="flex items-stretch gap-1 rounded-full border border-border bg-background/80 p-1 shadow-lg backdrop-blur-xl">
            <FloatingNavLink href={`/exercise/${prev.slug}`} label="Previous" name={prev.name} dir="prev" />
            <div aria-hidden className="my-1 w-px bg-border/80" />
            <FloatingNavLink href={`/exercise/${next.slug}`} label="Next" name={next.name} dir="next" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FloatingNavLink({
  href,
  label,
  name,
  dir,
}: {
  href: string;
  label: string;
  name: string;
  dir: "prev" | "next";
}) {
  return (
    <Link
      href={href}
      aria-label={`${label}: ${name}`}
      className="group flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      {dir === "prev" && (
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
      )}
      <span className="hidden lg:inline max-w-[10ch] truncate">{name}</span>
      <span className="lg:hidden uppercase tracking-wider font-mono text-[10px]">{label}</span>
      {dir === "next" && (
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}

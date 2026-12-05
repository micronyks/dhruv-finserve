"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = { children: React.ReactNode; className?: string; delay?: number; mode?: "enter" | "view"; once?: boolean; ariaLabel?: string };

export function MotionReveal({ children, className, delay = 0, mode = "view", once = true, ariaLabel }: Props) {
  const reduceMotion = useReducedMotion();
  const animation = reduceMotion ? {} : mode === "enter"
    ? { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } }
    : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once, amount: 0.14 } };

  return <motion.div className={className} aria-label={ariaLabel} {...animation} transition={{ duration: reduceMotion ? 0 : 0.48, delay: reduceMotion ? 0 : delay, ease: [0.2, 0, 0, 1] }}>{children}</motion.div>;
}

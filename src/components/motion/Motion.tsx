"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  getVariants,
  noopVariants,
  type MotionDuration,
  type MotionVariant,
} from "@/lib/motion/variants";

interface MotionProps {
  as?: "div" | "section" | "li" | "article" | "span";
  /** Só fade/reveal existem — Secção 21 (sem bounce/rotate/flip/3D). */
  variant: MotionVariant;
  /** Só 200/300/500ms existem — Secção 21. */
  duration?: MotionDuration;
  once?: boolean;
  className?: string;
  children: ReactNode;
}

const TAG_MAP = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  article: motion.article,
  span: motion.span,
} as const;

/** Único ponto de entrada autorizado do motion system. Respeita
 * prefers-reduced-motion automaticamente (Secção 28). */
export function Motion({
  as = "div",
  variant,
  duration = "base",
  once = true,
  className,
  children,
}: MotionProps) {
  const reduce = useReducedMotion();
  const MotionTag = TAG_MAP[as];
  const variants = reduce ? noopVariants : getVariants(variant, duration);

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={variants}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

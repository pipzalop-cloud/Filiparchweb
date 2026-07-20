import type { Variants } from "framer-motion";

/** Durações permitidas — Secção 21. Nunca adicionar outras. */
export const DURATIONS = {
  fast: 0.2,
  base: 0.3,
  slow: 0.5,
} as const;

export type MotionDuration = keyof typeof DURATIONS;
export type MotionVariant = "fade" | "reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export function fadeVariants(duration: MotionDuration): Variants {
  return {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: DURATIONS[duration], ease: EASE } },
  };
}

export function revealVariants(duration: MotionDuration): Variants {
  return {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: DURATIONS[duration], ease: EASE } },
  };
}

export const noopVariants: Variants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0 },
};

export function getVariants(variant: MotionVariant, duration: MotionDuration): Variants {
  return variant === "fade" ? fadeVariants(duration) : revealVariants(duration);
}

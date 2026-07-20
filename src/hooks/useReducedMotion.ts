"use client";

import { useReducedMotion as useFramerReducedMotion } from "framer-motion";

/** Wrapper fino sobre o hook do Framer Motion — ponto único de leitura de
 * prefers-reduced-motion, para manter a Secção 28 (acessibilidade) coerente
 * em toda a app. */
export function useReducedMotion(): boolean {
  return useFramerReducedMotion() ?? false;
}

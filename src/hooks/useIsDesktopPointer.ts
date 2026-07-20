"use client";

import { useEffect, useState } from "react";

/**
 * Confirma um ponteiro de rato real em desktop (Secção 22) — dupla checagem
 * (media query + evento pointermove real) para evitar falsos positivos em
 * dispositivos híbridos touch/mouse.
 */
export function useIsDesktopPointer(): boolean {
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "mouse") {
        setIsDesktopPointer(true);
        window.removeEventListener("pointermove", handlePointerMove);
      }
    }

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return isDesktopPointer;
}

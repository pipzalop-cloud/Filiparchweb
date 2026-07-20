"use client";

import { useEffect, useRef } from "react";
import { useIsDesktopPointer } from "@/hooks/useIsDesktopPointer";

const DOT_RADIUS_PX = 4;

/** Cursor custom, desktop-only, cor navy (Secção 22). Nunca interfere com
 * foco/clique/teclado; posição atualizada via ref (sem re-render). */
export function CustomCursor() {
  const isDesktopPointer = useIsDesktopPointer();
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDesktopPointer) return;

    document.documentElement.setAttribute("data-cursor", "custom");

    function handlePointerMove(event: PointerEvent) {
      const dot = dotRef.current;
      if (!dot) return;
      dot.style.transform = `translate3d(${event.clientX - DOT_RADIUS_PX}px, ${event.clientY - DOT_RADIUS_PX}px, 0)`;
    }

    window.addEventListener("pointermove", handlePointerMove);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeAttribute("data-cursor");
    };
  }, [isDesktopPointer]);

  if (!isDesktopPointer) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 h-2 w-2 rounded-full bg-navy"
    />
  );
}

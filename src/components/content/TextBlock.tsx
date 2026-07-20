import type { ReactNode } from "react";

interface TextBlockProps {
  children: ReactNode;
  width?: "narrow" | "wide" | "full";
  className?: string;
}

const WIDTH_CLASSES: Record<NonNullable<TextBlockProps["width"]>, string> = {
  narrow: "md:col-span-6 lg:col-span-6 lg:col-start-4",
  wide: "md:col-span-8 lg:col-span-10 lg:col-start-2",
  full: "md:col-span-8 lg:col-span-12",
};

/** Componente "Text Block" da Secção 20 — corpo de texto editorial dentro do grid. */
export function TextBlock({ children, width = "wide", className = "" }: TextBlockProps) {
  return <div className={`col-span-1 ${WIDTH_CLASSES[width]} ${className}`}>{children}</div>;
}

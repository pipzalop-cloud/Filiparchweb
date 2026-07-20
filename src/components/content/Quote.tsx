import type { ReactNode } from "react";

interface QuoteProps {
  children: ReactNode;
  attribution?: string;
}

/** Componente "Quote" da Secção 20. Reto, sem decoração — só uma régua navy. */
export function Quote({ children, attribution }: QuoteProps) {
  return (
    <blockquote className="my-12 border-l-2 border-navy pl-6 text-h3 font-light text-black">
      <p>{children}</p>
      {attribution ? (
        <footer className="mt-4 text-meta font-normal text-stone">— {attribution}</footer>
      ) : null}
    </blockquote>
  );
}

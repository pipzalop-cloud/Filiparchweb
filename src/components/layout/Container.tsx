import type { ElementType, ReactNode } from "react";

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Grid — Secção 9: 12 colunas / 1440px no desktop, 8 no tablet, 1 no mobile. */
export function Container({ as: Tag = "div", className = "", children }: ContainerProps) {
  return (
    <Tag
      className={`mx-auto grid w-full max-w-page grid-cols-1 gap-x-4 px-4 md:grid-cols-8 md:gap-x-6 md:px-6 lg:grid-cols-12 lg:gap-x-8 lg:px-8 ${className}`}
    >
      {children}
    </Tag>
  );
}

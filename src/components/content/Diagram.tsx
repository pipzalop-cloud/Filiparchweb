import { ManualAssetFrame } from "./ManualAssetFrame";

interface DiagramProps {
  src?: string;
  alt: string;
  caption?: string;
}

/** Componente "Diagramas" da Secção 20 — explicar pensamento e relações. */
export function Diagram({ src, alt, caption }: DiagramProps) {
  return <ManualAssetFrame src={src} alt={alt} note={caption} kind="diagram" />;
}

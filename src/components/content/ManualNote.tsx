import { ManualAssetFrame } from "./ManualAssetFrame";
import type { ManualAssetRef } from "@/lib/content/schema";

/** Componente "Notas" da Secção 20 — comentar, enfatizar, contextualizar. */
export function ManualNote({ src, alt, note }: ManualAssetRef) {
  return <ManualAssetFrame src={src} alt={alt} note={note} kind="note" />;
}

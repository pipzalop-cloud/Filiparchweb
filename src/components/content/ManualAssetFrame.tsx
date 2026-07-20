import Image from "next/image";
import { manualAssetExists } from "@/lib/content/assets";

interface ManualAssetFrameProps {
  src?: string;
  alt: string;
  note?: string;
  kind: "note" | "diagram";
}

/**
 * Ponto único de decisão "existe / não existe" para elementos manuais
 * (Secção 10). Nunca gera nem simula traço manual — o placeholder é sempre
 * geométrico e neutro (caixa tracejada reta + texto).
 */
export function ManualAssetFrame({ src, alt, note, kind }: ManualAssetFrameProps) {
  const exists = manualAssetExists(src);

  if (exists && src) {
    const publicSrc = `/assets-manuais/${src}`;
    const isSvg = src.toLowerCase().endsWith(".svg");

    return (
      <figure className="my-8">
        {isSvg ? (
          // SVGs manuais são renderizados diretamente; next/image não traz
          // benefício de otimização para vetoriais.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={publicSrc} alt={alt} className="h-auto w-full" />
        ) : (
          <Image src={publicSrc} alt={alt} width={1200} height={800} className="h-auto w-full" />
        )}
        {note ? <figcaption className="mt-2 text-meta text-stone">{note}</figcaption> : null}
      </figure>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className="my-8 flex min-h-32 w-full items-center justify-center border border-dashed border-black p-6 text-center"
    >
      <p className="text-meta text-black">
        {"PLACEHOLDER: elemento manual — inserir ficheiro da Filipa aqui: assets-manuais/"}
        {src ?? `(${kind}-sem-nome-de-ficheiro-definido)`}
      </p>
    </div>
  );
}

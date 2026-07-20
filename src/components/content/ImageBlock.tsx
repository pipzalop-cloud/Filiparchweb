import Image from "next/image";
import { projectImageExists } from "@/lib/content/assets";
import type { ImageCategory } from "@/lib/content/schema";

interface ImageBlockProps {
  /** Caminho relativo dentro de public/projects/ */
  src: string;
  alt: string;
  category: ImageCategory;
  caption?: string;
  priority?: boolean;
}

/** Componente "Image Block" da Secção 20, com categorias da Secção 19. */
export function ImageBlock({ src, alt, category, caption, priority }: ImageBlockProps) {
  const exists = projectImageExists(src);

  if (!exists) {
    return (
      <figure className="my-8" data-category={category}>
        <div
          role="img"
          aria-label={alt}
          className="flex min-h-48 w-full items-center justify-center border border-dashed border-black p-6 text-center"
        >
          <p className="text-meta text-black">
            {"PLACEHOLDER: imagem em falta — inserir ficheiro em public/projects/"}
            {src}
          </p>
        </div>
        {caption ? <figcaption className="mt-2 text-meta text-stone">{caption}</figcaption> : null}
      </figure>
    );
  }

  return (
    <figure className="my-8" data-category={category}>
      <Image
        src={`/projects/${src}`}
        alt={alt}
        width={1600}
        height={1067}
        priority={priority}
        className="h-auto w-full"
      />
      {caption ? <figcaption className="mt-2 text-meta text-stone">{caption}</figcaption> : null}
    </figure>
  );
}

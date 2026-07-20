import type { ComponentProps, ReactNode } from "react";
import { ImageBlock } from "@/components/content/ImageBlock";
import { ManualNote } from "@/components/content/ManualNote";
import { Diagram } from "@/components/content/Diagram";
import { Quote } from "@/components/content/Quote";

/** Mapa de componentes disponíveis dentro do corpo MDX (Secção 20). Cobre a
 * tipografia base do Markdown e expõe explicitamente ImageBlock/ManualNote/
 * Diagram/Quote para uso direto como tags JSX no conteúdo editorial. */
export const mdxComponents = {
  h2: (props: ComponentProps<"h2">) => (
    <h2 className="mt-16 text-h2 font-medium text-black" {...props} />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3 className="mt-12 text-h3 font-medium text-black" {...props} />
  ),
  p: (props: ComponentProps<"p">) => <p className="mt-4 text-body text-black" {...props} />,
  ul: (props: ComponentProps<"ul">) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-body text-black" {...props} />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-body text-black" {...props} />
  ),
  a: (props: ComponentProps<"a">) => (
    <a className="underline underline-offset-2 hover:text-navy" {...props} />
  ),
  blockquote: ({ children }: { children?: ReactNode }) => <Quote>{children}</Quote>,
  ImageBlock,
  ManualNote,
  Diagram,
  Quote,
};

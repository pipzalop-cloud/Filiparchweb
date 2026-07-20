import { Container } from "@/components/layout/Container";
import { ManualNote } from "@/components/content/ManualNote";
import { Motion } from "@/components/motion/Motion";
import type { ManualAssetRef } from "@/lib/content/schema";

interface HeroProps {
  /** Máximo 3 linhas (Secção 13), imposto estruturalmente pelo HeroSchema. */
  lines: string[];
  manualGesture: ManualAssetRef;
  manualNote: ManualAssetRef;
}

/** Componente "Hero" da Secção 20 / estrutura da Secção 13. */
export function Hero({ lines, manualGesture, manualNote }: HeroProps) {
  return (
    <section className="pb-24 pt-16 md:pt-24 lg:pt-32">
      <Container>
        <Motion
          as="div"
          variant="reveal"
          duration="slow"
          className="col-span-1 md:col-span-8 lg:col-span-10"
        >
          <h1 className="text-hero font-light text-black">
            {lines.map((line, index) => (
              <span key={index} className="block">
                {line}
              </span>
            ))}
          </h1>
        </Motion>

        <div className="col-span-1 mt-16 md:col-span-4 lg:col-span-6">
          <ManualNote {...manualGesture} />
        </div>
        <div className="col-span-1 md:col-span-4 lg:col-span-6 lg:mt-16">
          <ManualNote {...manualNote} />
        </div>
      </Container>
    </section>
  );
}

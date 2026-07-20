import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { Container } from "@/components/layout/Container";
import { ContactDetails } from "@/components/content/ContactDetails";
import { Motion } from "@/components/motion/Motion";

interface ContactSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function ContactSection({ locale, dict }: ContactSectionProps) {
  return (
    <section className="border-t border-black py-24">
      <Container>
        <Motion as="div" variant="fade" className="col-span-1 md:col-span-8 lg:col-span-12">
          <h2 className="mb-12 text-h2 font-light text-black">{dict.home.contactTitle}</h2>
          <ContactDetails locale={locale} dict={dict} />
        </Motion>
      </Container>
    </section>
  );
}

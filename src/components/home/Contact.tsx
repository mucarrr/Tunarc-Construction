import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/contact/ContactForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { site } from "@/lib/site";

export async function Contact() {
  const t = await getTranslations("contact");
  const wa = await getTranslations("whatsapp");
  const waDigits = site.whatsapp.replace(/\D/g, "");
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(wa("prefill"))}`
    : null;

  return (
    <section id="contact" className="scroll-mt-32 bg-surface py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:px-8">
        <ScrollReveal>
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-[-0.02em] text-ink md:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{t("sub")}</p>
          {waHref ? (
            <p className="mt-6 text-base text-ink-soft">
              {t("directLead")}{" "}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium whitespace-nowrap text-ink underline-offset-4 hover:underline"
              >
                {t("direct")}
              </a>
            </p>
          ) : null}
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <ContactForm />
        </ScrollReveal>
      </div>
    </section>
  );
}

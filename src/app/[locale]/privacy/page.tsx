import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AtmoGrid } from "@/components/ui/AtmoGrid";
import { pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

const sectionKeys = [
  "controller",
  "data",
  "purpose",
  "retention",
  "rights",
  "cookies",
] as const;

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  const meta = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale,
    path: "/privacy",
    title: t("title"),
    description: t("description"),
    ogAlt: meta("ogAlt"),
    shareTitle: `${t("title")} · ${meta("title")}`,
  });
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");

  return (
    <div className="relative overflow-hidden">
      <AtmoGrid vignette={false} className="opacity-80" />
      <article className="relative mx-auto max-w-3xl px-5 pb-14 pt-36 md:px-8 md:pb-20 md:pt-44">
        <h1 className="font-display text-4xl tracking-[-0.02em] text-ink md:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-3 text-base text-muted">{t("updated")}</p>
        <p className="mt-6 text-lg leading-relaxed text-ink-soft">{t("intro")}</p>

        <div className="mt-8 space-y-8">
          {sectionKeys.map((key) => (
            <section key={key}>
              <h2 className="font-display text-2xl text-ink">
                {t(`sections.${key}.title`)}
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                {t(`sections.${key}.body`)}
              </p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}

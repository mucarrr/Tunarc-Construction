import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return {
    title: t("title"),
    robots: { index: false, follow: false },
  };
}

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-5 pb-20 pt-36 md:px-8">
      <p className="text-sm font-medium tracking-[0.22em] text-accent uppercase">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl tracking-[-0.02em] text-ink md:text-5xl">
        {t("title")}
      </h1>
      <p className="mt-4 text-lg text-ink-soft">{t("body")}</p>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit bg-ink px-5 py-3 text-base font-medium text-on-dark"
      >
        {t("home")}
      </Link>
    </div>
  );
}

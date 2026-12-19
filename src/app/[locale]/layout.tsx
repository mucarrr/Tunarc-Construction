import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { EB_Garamond, Source_Sans_3 } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SiteJsonLd } from "@/components/seo/JsonLd";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import "../globals.css";

const display = EB_Garamond({
  variable: "--font-display",
  subsets: ["latin", "latin-ext", "greek"],
  display: "swap",
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin", "latin-ext", "greek"],
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(getSiteUrl()),
    ...pageMetadata({
      locale,
      title: t("homeTitle"),
      description: t("description"),
      ogAlt: t("ogAlt"),
      keywords: t("keywords"),
      absoluteTitle: true,
    }),
    title: {
      default: t("homeTitle"),
      template: `%s · ${t("title")}`,
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const clientMessages = {
    nav: messages.nav,
    contact: messages.contact,
  };

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <NextIntlClientProvider messages={clientMessages}>
          <SiteJsonLd />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

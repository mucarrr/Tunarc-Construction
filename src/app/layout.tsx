import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { getSiteUrl, site } from "@/lib/site";

type Props = {
  children: ReactNode;
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: site.legalName,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "construction",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#1d2027",
  colorScheme: "light",
};

/** Root shell — locale html/body live in `[locale]/layout`. */
export default function RootLayout({ children }: Props) {
  return children;
}

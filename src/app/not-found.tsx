import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found · TUNARC Development",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <html lang="en">
      <body className="min-h-full bg-bg text-ink antialiased">
        <div className="mx-auto flex min-h-svh max-w-3xl flex-col justify-center px-5">
          <p className="text-sm font-medium tracking-[0.22em] text-accent uppercase">
            404
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-[-0.02em]">
            Page not found
          </h1>
          <p className="mt-4 text-lg text-ink-soft">
            The page you requested does not exist or has moved.
          </p>
          <Link
            href="/en"
            className="mt-8 inline-flex w-fit bg-ink px-5 py-3 text-base font-medium text-on-dark"
          >
            Back to home
          </Link>
        </div>
      </body>
    </html>
  );
}

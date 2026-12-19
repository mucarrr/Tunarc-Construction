"use client";

import { useLocale, useTranslations } from "next-intl";
import { useActionState } from "react";
import { Link } from "@/i18n/navigation";
import {
  submitContact,
  type ContactState,
} from "@/lib/contact/actions";
import { cn } from "@/lib/cn";

const initial: ContactState = { ok: false };

export function ContactForm() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [state, action, pending] = useActionState(submitContact, initial);

  const fieldError = (name: string) =>
    state.fields?.includes(name) ? "border-red-700/50" : "border-line";

  return (
    <form action={action} className="relative space-y-5" noValidate>
      <input type="hidden" name="locale" value={locale} />
      <div className="absolute left-[-9999px]" aria-hidden>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2 text-base">
          <span className="text-muted">{t("name")}</span>
          <input
            name="name"
            required
            minLength={2}
            className={cn(
              "w-full border bg-transparent px-3 py-3 text-base text-ink outline-none transition-colors focus:border-accent",
              fieldError("name"),
            )}
          />
        </label>
        <label className="block space-y-2 text-base">
          <span className="text-muted">{t("email")}</span>
          <input
            name="email"
            type="email"
            required
            className={cn(
              "w-full border bg-transparent px-3 py-3 text-base text-ink outline-none transition-colors focus:border-accent",
              fieldError("email"),
            )}
          />
        </label>
      </div>

      <label className="block space-y-2 text-base">
        <span className="text-muted">{t("phone")}</span>
        <input
          name="phone"
          type="tel"
          required
          minLength={6}
          className={cn(
            "w-full border bg-transparent px-3 py-3 text-base text-ink outline-none transition-colors focus:border-accent",
            fieldError("phone"),
          )}
        />
      </label>

      <label className="block space-y-2 text-base">
        <span className="text-muted">{t("message")}</span>
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          className={cn(
            "w-full resize-y border bg-transparent px-3 py-3 text-base text-ink outline-none transition-colors focus:border-accent",
            fieldError("message"),
          )}
        />
      </label>

      <label className="flex items-start gap-3 text-base text-ink-soft">
        <input
          name="consent"
          type="checkbox"
          value="on"
          required
          className="mt-1 size-4 accent-accent"
        />
        <span>
          {t("consent")}{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
            {t("consentLink")}
          </Link>
        </span>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center bg-ink px-6 py-3.5 text-base font-medium text-on-dark transition-colors hover:bg-accent-deep disabled:opacity-60"
      >
        {pending ? t("sending") : t("submit")}
      </button>

      {state.ok && !state.error ? (
        <p className="text-base text-accent-deep" role="status">
          {t("success")}
        </p>
      ) : null}
      {state.error ? (
        <p className="text-base text-red-800" role="alert">
          {t("error")}
        </p>
      ) : null}
    </form>
  );
}

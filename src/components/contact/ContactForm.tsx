"use client";

import { useLocale, useTranslations } from "next-intl";
import { useActionState } from "react";
import { Link } from "@/i18n/navigation";
import {
  submitContact,
  type ContactState,
} from "@/lib/contact/actions";
import type { ContactField } from "@/lib/contact/schema";
import { cn } from "@/lib/cn";

const initial: ContactState = { ok: false };

export function ContactForm() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [state, action, pending] = useActionState(submitContact, initial);

  const hasField = (name: ContactField) => Boolean(state.fields?.includes(name));
  const fieldError = (name: ContactField) =>
    hasField(name) ? "border-red-700/50" : "border-line";
  const fieldMessage = (name: ContactField) =>
    hasField(name) ? (
      <p id={`${name}-error`} className="text-sm text-red-800" role="alert">
        {t(`errors.${name}`)}
      </p>
    ) : null;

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
            aria-invalid={hasField("name")}
            aria-describedby={hasField("name") ? "name-error" : undefined}
            className={cn(
              "w-full border bg-transparent px-3 py-3 text-base text-ink outline-none transition-colors focus:border-accent",
              fieldError("name"),
            )}
          />
          {fieldMessage("name")}
        </label>
        <label className="block space-y-2 text-base">
          <span className="text-muted">{t("email")}</span>
          <input
            name="email"
            type="email"
            required
            aria-invalid={hasField("email")}
            aria-describedby={hasField("email") ? "email-error" : undefined}
            className={cn(
              "w-full border bg-transparent px-3 py-3 text-base text-ink outline-none transition-colors focus:border-accent",
              fieldError("email"),
            )}
          />
          {fieldMessage("email")}
        </label>
      </div>

      <label className="block space-y-2 text-base">
        <span className="text-muted">{t("phone")}</span>
        <input
          name="phone"
          type="tel"
          required
          minLength={6}
          aria-invalid={hasField("phone")}
          aria-describedby={hasField("phone") ? "phone-error" : undefined}
          className={cn(
            "w-full border bg-transparent px-3 py-3 text-base text-ink outline-none transition-colors focus:border-accent",
            fieldError("phone"),
          )}
        />
        {fieldMessage("phone")}
      </label>

      <label className="block space-y-2 text-base">
        <span className="text-muted">{t("message")}</span>
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          aria-invalid={hasField("message")}
          aria-describedby={hasField("message") ? "message-error" : undefined}
          className={cn(
            "w-full resize-y border bg-transparent px-3 py-3 text-base text-ink outline-none transition-colors focus:border-accent",
            fieldError("message"),
          )}
        />
        {fieldMessage("message")}
      </label>

      <div className="space-y-2">
        <label className="flex items-start gap-3 text-base text-ink-soft">
          <input
            name="consent"
            type="checkbox"
            value="on"
            required
            aria-invalid={hasField("consent")}
            aria-describedby={hasField("consent") ? "consent-error" : undefined}
            className="mt-1 size-4 accent-accent"
          />
          <span>
            {t("consent")}{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
              {t("consentLink")}
            </Link>
          </span>
        </label>
        {fieldMessage("consent")}
      </div>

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
      {state.rateLimited ? (
        <p className="text-base text-red-800" role="alert">
          {t("rateLimited")}
        </p>
      ) : null}
      {state.error && !state.fields?.length && !state.rateLimited ? (
        <p className="text-base text-red-800" role="alert">
          {t("error")}
        </p>
      ) : null}
    </form>
  );
}

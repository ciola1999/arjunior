"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { AlertCircle, CheckCircle2, Loader2, Lock } from "lucide-react";
import { useTheme } from "next-themes";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { AuroraBackdrop } from "@/components/ui/aurora-backdrop";
import { Button } from "@/components/ui/button";
import { MagneticWrap, Reveal } from "@/components/ui/motion-primitives";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useLanguage } from "@/context/LanguageContext";
import type { ContactPurpose } from "@/data/i18n";
import { isValidRecruiterContact } from "@/lib/validators";

type SubmitState = "idle" | "submitting" | "success" | "rate_limited" | "error";

interface FieldErrors {
  name?: string;
  contact?: string;
  purpose?: string;
  message?: string;
  turnstile?: string;
}

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";

export function ContactSection() {
  const { lang, t } = useLanguage();
  const { resolvedTheme } = useTheme();
  const turnstileRef = useRef<TurnstileInstance | undefined>(undefined);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [purpose, setPurpose] = useState<ContactPurpose>("cv_request");
  const [message, setMessage] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [startedAt, setStartedAt] = useState<number>(0);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitState>("idle");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setStartedAt(Date.now());
  }, []);

  const resetForm = () => {
    setName("");
    setContact("");
    setPurpose("cv_request");
    setMessage("");
    setWebsiteUrl("");
    setTurnstileToken("");
    setErrors({});
    setStatus("idle");
    setStartedAt(Date.now());
    turnstileRef.current?.reset();
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2 || name.trim().length > 100) {
      next.name = t.contact.validation.name;
    }
    if (!isValidRecruiterContact(contact)) {
      next.contact = t.contact.validation.contact;
    }
    if (!["cv_request", "job_offer", "tech_discussion"].includes(purpose)) {
      next.purpose = t.contact.validation.purpose;
    }
    if (message.trim().length > 1000) {
      next.message = t.contact.validation.message;
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      next.turnstile = t.contact.validation.turnstile;
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fieldErrors = validate();
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          purpose,
          message: message.trim(),
          turnstileToken,
          website_url: websiteUrl,
          started_at: startedAt || Date.now(),
        }),
      });

      if (response.status === 429) {
        setStatus("rate_limited");
        return;
      }

      if (!response.ok) {
        setStatus("error");
        turnstileRef.current?.reset();
        setTurnstileToken("");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      turnstileRef.current?.reset();
      setTurnstileToken("");
    }
  };

  const inputClass =
    "h-12 w-full rounded-lg border border-border-input bg-surface px-3.5 text-base text-fg placeholder:text-fg-muted/80 focus-visible:border-accent transition-colors";

  return (
    <section
      id="kontak"
      className="relative scroll-mt-20 overflow-x-clip py-16 sm:py-22"
    >
      <AuroraBackdrop variant="closing" />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Privacy explanation */}
        <Reveal className="flex flex-col justify-start lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-gold">
              04 / {lang === "id" ? "KONTAK" : "CONTACT"}
            </span>
            <span
              className="h-px w-12 bg-gradient-to-r from-amber-500/70 to-transparent"
              aria-hidden="true"
            />
          </div>
          <h2 className="font-display mt-2.5 text-3xl font-normal tracking-tight text-fg sm:text-5xl">
            {t.contact.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-fg-muted">
            {t.contact.privacyCopy}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-fg-muted">
            {t.contact.responseNote}
          </p>

          <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-border bg-surface p-4 text-sm text-fg-muted">
            <Lock
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal-text"
              aria-hidden="true"
            />
            <span>{t.contact.securityNote}</span>
          </div>
        </Reveal>

        {/* Form card */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <SpotlightCard beam className="p-6 sm:p-8">
            {status === "success" ? (
              <output className="flex flex-col items-start gap-4">
                <div
                  className="flex w-full items-start gap-3 rounded-lg border p-4"
                  style={{
                    backgroundColor: "var(--success-bg)",
                    borderColor: "var(--success-border)",
                    color: "var(--success)",
                  }}
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-bold text-fg">
                      {t.contact.states.successTitle}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                      {t.contact.states.successBody}
                    </p>
                  </div>
                </div>
                <Button variant="outline" onClick={resetForm}>
                  {t.contact.states.sendAnother}
                </Button>
              </output>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative flex flex-col gap-5"
              >
                {/* Honeypot field */}
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="website_url">Website</label>
                  <input
                    id="website_url"
                    name="website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-semibold text-fg"
                  >
                    {t.contact.labels.name}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder={t.contact.placeholders.name}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    className={inputClass}
                  />
                  {errors.name ? (
                    <p
                      id="err-name"
                      className="mt-1.5 text-sm font-medium"
                      style={{ color: "var(--danger)" }}
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-reply"
                    className="mb-1.5 block text-sm font-semibold text-fg"
                  >
                    {t.contact.labels.contact}
                  </label>
                  <input
                    id="contact-reply"
                    name="contact"
                    type="text"
                    required
                    maxLength={100}
                    placeholder={t.contact.placeholders.contact}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={
                      errors.contact ? "err-contact" : undefined
                    }
                    className={inputClass}
                  />
                  {errors.contact ? (
                    <p
                      id="err-contact"
                      className="mt-1.5 text-sm font-medium"
                      style={{ color: "var(--danger)" }}
                    >
                      {errors.contact}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-purpose"
                    className="mb-1.5 block text-sm font-semibold text-fg"
                  >
                    {t.contact.labels.purpose}
                  </label>
                  <select
                    id="contact-purpose"
                    name="purpose"
                    value={purpose}
                    onChange={(e) =>
                      setPurpose(e.target.value as ContactPurpose)
                    }
                    aria-invalid={Boolean(errors.purpose)}
                    className={inputClass}
                  >
                    <option value="cv_request">
                      {t.contact.purposes.cv_request}
                    </option>
                    <option value="job_offer">
                      {t.contact.purposes.job_offer}
                    </option>
                    <option value="tech_discussion">
                      {t.contact.purposes.tech_discussion}
                    </option>
                  </select>
                  {errors.purpose ? (
                    <p
                      className="mt-1.5 text-sm font-medium"
                      style={{ color: "var(--danger)" }}
                    >
                      {errors.purpose}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-fg"
                  >
                    {t.contact.labels.message}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    maxLength={1000}
                    placeholder={t.contact.placeholders.message}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "err-message" : undefined
                    }
                    className="w-full rounded-lg border border-border-input bg-surface px-3.5 py-3 text-base text-fg placeholder:text-fg-muted/80 focus-visible:border-accent transition-colors"
                  />
                  {errors.message ? (
                    <p
                      id="err-message"
                      className="mt-1.5 text-sm font-medium"
                      style={{ color: "var(--danger)" }}
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {/* Cloudflare Turnstile */}
                <div>
                  {TURNSTILE_SITE_KEY && mounted ? (
                    <Turnstile
                      ref={turnstileRef}
                      siteKey={TURNSTILE_SITE_KEY}
                      onSuccess={(token) => {
                        setTurnstileToken(token);
                        setErrors((prev) => ({
                          ...prev,
                          turnstile: undefined,
                        }));
                      }}
                      onExpire={() => setTurnstileToken("")}
                      onError={() => setTurnstileToken("")}
                      options={{
                        theme: resolvedTheme === "dark" ? "dark" : "light",
                        size: "flexible",
                      }}
                    />
                  ) : (
                    <p className="rounded-md border border-border bg-surface-muted px-3 py-2 text-xs text-fg-muted">
                      {t.contact.devTurnstileNote}
                    </p>
                  )}
                  {errors.turnstile ? (
                    <p
                      className="mt-1.5 text-sm font-medium"
                      style={{ color: "var(--danger)" }}
                    >
                      {errors.turnstile}
                    </p>
                  ) : null}
                </div>

                {status === "rate_limited" || status === "error" ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border p-3.5 text-sm"
                    style={{
                      backgroundColor: "var(--danger-bg)",
                      borderColor: "var(--danger-border)",
                      color: "var(--danger)",
                    }}
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {status === "rate_limited"
                        ? t.contact.states.rateLimitError
                        : t.contact.states.genericError}
                    </span>
                  </div>
                ) : null}

                <div className="pt-1">
                  <MagneticWrap className="w-full sm:w-auto sm:inline-block">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={status === "submitting"}
                      className="w-full sm:w-auto"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>{t.contact.submitting}</span>
                        </>
                      ) : (
                        t.contact.submit
                      )}
                    </Button>
                  </MagneticWrap>
                </div>
              </form>
            )}
          </SpotlightCard>
        </Reveal>
      </div>

      <div className="gold-hairline absolute inset-x-0 bottom-0" />
    </section>
  );
}

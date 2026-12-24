"use client";

import { useLanguage } from "@/context/LanguageContext";
import { getPublicSocialLinks } from "@/data/social";

export function Footer() {
  const { t } = useLanguage();
  const socialLinks = getPublicSocialLinks();

  return (
    <footer className="pt-10 pb-24 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold text-fg">{t.footer.copyright}</p>
          <p className="mt-1 text-xs text-fg-muted">{t.footer.privacyNote}</p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <p className="font-mono text-xs text-fg-muted">
            {t.footer.socialHeading}
          </p>
          <ul className="flex flex-wrap items-center gap-2">
            {socialLinks.map((item) => (
              <li key={item.id}>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex min-h-10 items-center rounded-lg border border-border bg-surface px-3.5 text-sm font-medium text-fg hover:border-border-input hover:bg-surface-muted transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-surface-muted px-3.5 text-sm text-fg-muted"
                    title={t.footer.comingSoon}
                  >
                    <span className="font-medium text-fg">{item.label}</span>
                    <span className="text-xs">({t.footer.comingSoon})</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

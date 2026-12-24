"use client";

import { GraduationCap, ShieldCheck } from "lucide-react";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion-primitives";
import { useLanguage } from "@/context/LanguageContext";

export function BentoSection() {
  const { t } = useLanguage();

  return (
    <section
      id="profil"
      className="scroll-mt-20 border-b border-border py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            {t.bento.heading}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-fg-muted">
            {t.bento.subheading}
          </p>
        </Reveal>

        <StaggerGroup className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12 lg:gap-5">
          {/* Card 1: Brief Profile */}
          <StaggerItem className="md:col-span-7">
            <article className="theme-surface h-full rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:border-border-input md:hover:-translate-y-0.5 sm:p-7">
              <p className="font-mono text-xs font-medium text-accent-text">
                {t.bento.profile.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-bold text-fg leading-snug">
                {t.bento.profile.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted sm:text-base">
                {t.bento.profile.body}
              </p>
            </article>
          </StaggerItem>

          {/* Card 2: Project Scope Stats */}
          <StaggerItem className="md:col-span-5">
            <article className="theme-surface h-full rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:border-border-input md:hover:-translate-y-0.5 sm:p-7">
              <p className="font-mono text-xs font-medium text-accent-teal-text">
                {t.bento.stats.eyebrow}
              </p>
              <dl className="mt-4 flex flex-col divide-y divide-border">
                {t.bento.stats.items.map((stat) => (
                  <div
                    key={stat.value}
                    className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="text-sm text-fg-muted">{stat.label}</dt>
                    <dd className="font-mono text-lg font-bold text-fg sm:text-xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </StaggerItem>

          {/* Card 3: Education (Generic) */}
          <StaggerItem className="md:col-span-5">
            <article className="theme-surface flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:border-border-input md:hover:-translate-y-0.5 sm:p-7">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-accent-text">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>{t.bento.education.eyebrow}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-fg leading-snug">
                  {t.bento.education.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-fg-muted">
                  {t.bento.education.institution}
                </p>
              </div>
              <p className="mt-5 border-t border-border pt-4 text-sm text-fg-muted">
                {t.bento.education.status}
              </p>
            </article>
          </StaggerItem>

          {/* Card 4: Security & Quality Standards */}
          <StaggerItem className="md:col-span-7">
            <article className="theme-surface h-full rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:border-border-input md:hover:-translate-y-0.5 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-accent-teal-text">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.bento.standards.eyebrow}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-fg sm:text-xl">
                {t.bento.standards.title}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {t.bento.standards.items.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-lg border border-border bg-surface-muted p-4"
                  >
                    <p className="text-sm font-semibold text-fg leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}

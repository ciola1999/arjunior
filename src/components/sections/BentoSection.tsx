"use client";

import { GraduationCap, ShieldCheck } from "lucide-react";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion-primitives";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useLanguage } from "@/context/LanguageContext";

export function BentoSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="profil" className="relative scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-gold">
              01 / {lang === "id" ? "KAPABILITAS" : "CAPABILITIES"}
            </span>
            <span
              className="h-px w-12 bg-gradient-to-r from-amber-500/70 to-transparent"
              aria-hidden="true"
            />
          </div>
          <h2 className="font-display mt-2.5 text-3xl font-normal tracking-tight text-fg sm:text-5xl">
            {t.bento.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-fg-muted">
            {t.bento.subheading}
          </p>
        </Reveal>

        <StaggerGroup className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-12 lg:gap-5">
          {/* Card 1: Brief Profile */}
          <StaggerItem index={0} className="md:col-span-7">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <p className="font-mono text-xs font-medium text-accent-text">
                {t.bento.profile.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-bold text-fg leading-snug">
                {t.bento.profile.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted sm:text-base">
                {t.bento.profile.body}
              </p>
            </SpotlightCard>
          </StaggerItem>

          {/* Card 2: Project Scope Stats */}
          <StaggerItem index={1} className="md:col-span-5">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <p className="font-mono text-xs font-medium text-gold">
                {t.bento.stats.eyebrow}
              </p>
              <dl className="mt-4 flex flex-col divide-y divide-border dark:divide-amber-500/15">
                {t.bento.stats.items.map((stat) => (
                  <div
                    key={stat.value}
                    className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="text-sm text-fg-muted">{stat.label}</dt>
                    <dd className="font-display text-2xl leading-none text-fg sm:text-3xl dark:text-amber-200">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </StaggerItem>

          {/* Card 3: Education (Generic) */}
          <StaggerItem index={2} className="md:col-span-5">
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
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
              <p className="mt-5 border-t border-border pt-4 text-sm text-fg-muted dark:border-amber-500/20">
                {t.bento.education.status}
              </p>
            </SpotlightCard>
          </StaggerItem>

          {/* Card 4: Security & Quality Standards */}
          <StaggerItem index={3} className="md:col-span-7">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-accent-teal-text">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.bento.standards.eyebrow}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-fg sm:text-xl">
                {t.bento.standards.title}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {t.bento.standards.items.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-lg border border-border bg-surface-muted p-4 dark:border-zinc-800"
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
            </SpotlightCard>
          </StaggerItem>
        </StaggerGroup>
      </div>

      <div className="gold-hairline absolute inset-x-0 bottom-0" />
    </section>
  );
}

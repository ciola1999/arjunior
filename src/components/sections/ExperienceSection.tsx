"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/motion-primitives";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TabsList } from "@/components/ui/tabs";
import { useLanguage } from "@/context/LanguageContext";

type SkillTab = "tech" | "ops";

export function ExperienceSection() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<SkillTab>("ops");

  const activeGroups =
    activeTab === "tech" ? t.experience.skills.tech : t.experience.skills.ops;

  return (
    <section id="pengalaman" className="relative scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-gold">
              03 / {lang === "id" ? "PENGALAMAN" : "EXPERIENCE"}
            </span>
            <span
              className="h-px w-12 bg-gradient-to-r from-amber-500/70 to-transparent"
              aria-hidden="true"
            />
          </div>
          <h2 className="font-display mt-2.5 text-3xl font-normal tracking-tight text-fg sm:text-5xl">
            {t.experience.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-fg-muted">
            {t.experience.subheading}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Timeline Column */}
          <Reveal className="lg:col-span-6">
            <h3 className="text-lg font-bold text-fg">
              {t.experience.timelineHeading}
            </h3>
            <ol className="relative mt-6 flex flex-col gap-6 border-l border-border pl-6 dark:border-amber-500/30">
              {t.experience.timeline.map((item) => (
                <li key={item.period} className="relative">
                  <span
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-surface bg-accent dark:bg-amber-400"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-accent-text">
                      {item.period}
                    </span>
                    <Badge variant="neutral">{item.sector}</Badge>
                  </div>
                  <h4 className="mt-2 text-base font-bold text-fg leading-snug">
                    {item.role}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {item.summary}
                  </p>
                  <ul className="mt-3 flex flex-col gap-1.5 text-sm text-fg-muted list-disc pl-4">
                    {item.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Skills Map Column */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <h3 className="text-lg font-bold text-fg">
              {t.experience.skillsHeading}
            </h3>

            <div className="mt-6">
              <TabsList<SkillTab>
                idPrefix="skills"
                ariaLabel={t.experience.skillsHeading}
                activeId={activeTab}
                onChange={setActiveTab}
                options={[
                  { id: "ops", label: t.experience.skillTabs.ops },
                  { id: "tech", label: t.experience.skillTabs.tech },
                ]}
              />
            </div>

            <div
              role="tabpanel"
              id={`skills-panel-${activeTab}`}
              aria-labelledby={`skills-tab-${activeTab}`}
              className="mt-5 flex flex-col gap-4"
            >
              {activeGroups.map((group) => (
                <SpotlightCard key={group.group} className="p-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wide text-fg-muted">
                    {group.group}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li key={skill}>
                        <span className="inline-block rounded-md border border-border bg-surface-muted px-3 py-1.5 text-sm font-medium text-fg dark:border-zinc-800">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="gold-hairline absolute inset-x-0 bottom-0" />
    </section>
  );
}

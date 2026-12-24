"use client";

import { Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { HeroCanvas } from "@/components/canvas/HeroCanvas";
import { buttonClasses } from "@/components/ui/button";
import { ParallaxOffset, Reveal } from "@/components/ui/motion-primitives";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showLightNudge = mounted && resolvedTheme !== "dark";

  return (
    <section
      id="top"
      className="border-b border-border py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy Column */}
        <Reveal className="flex flex-col items-start lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg-muted">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
              aria-hidden="true"
            />
            <span>{t.hero.status}</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-fg sm:text-5xl lg:text-6xl">
            {t.hero.name}
          </h1>
          <p className="mt-2 font-mono text-sm font-medium text-accent-text sm:text-base">
            {t.hero.role}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {t.hero.description}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#kontak"
              className={buttonClasses({ variant: "primary", size: "lg" })}
            >
              {t.hero.primaryCta}
            </a>
            <a
              href="#karya"
              className={buttonClasses({ variant: "outline", size: "lg" })}
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </Reveal>

        {/* Right 3D Showcase Column */}
        <ParallaxOffset
          offset={18}
          className="flex flex-col gap-3 lg:col-span-7"
        >
          <HeroCanvas />

          {showLightNudge ? (
            <div className="flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-fg-muted hover:border-border-input hover:text-fg transition-colors sm:text-sm"
              >
                <Moon
                  className="h-4 w-4 shrink-0 text-accent-text"
                  aria-hidden="true"
                />
                <span>{t.hero.nudgeDark}</span>
              </button>
            </div>
          ) : null}
        </ParallaxOffset>
      </div>
    </section>
  );
}

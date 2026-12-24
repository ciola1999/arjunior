"use client";

import { Moon, Pause, Play } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { HeroCanvas } from "@/components/canvas/HeroCanvas";
import { AuroraBackdrop } from "@/components/ui/aurora-backdrop";
import { buttonClasses } from "@/components/ui/button";
import {
  CurtainReveal,
  MagneticWrap,
  ParallaxOffset,
  Reveal,
} from "@/components/ui/motion-primitives";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { lang, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [auroraPaused, setAuroraPaused] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const showLightNudge = mounted && resolvedTheme !== "dark";

  const proofMetrics =
    lang === "id"
      ? [
          { value: "37+", label: "Modul Operasional" },
          { value: "3 Platform", label: "Web • Desktop • Android" },
          { value: "Offline-First", label: "Sinkronisasi & RBAC" },
        ]
      : [
          { value: "37+", label: "Operational Modules" },
          { value: "3 Platforms", label: "Web • Desktop • Android" },
          { value: "Offline-First", label: "Sync & RBAC" },
        ];

  const nudgeLabel =
    lang === "id"
      ? "Aktifkan Mode Gelap Aurora untuk tampilan 3D penuh"
      : "Enable Aurora Dark Mode for the full 3D showcase";

  const editorialPhrase =
    lang === "id"
      ? "Tertib operasional, rekayasa sistem nyata."
      : "Orderly operations, real systems engineering.";

  return (
    <section
      id="top"
      className="relative overflow-x-clip py-12 sm:py-16 lg:flex lg:min-h-[calc(100dvh-4rem)] lg:items-center lg:py-14"
    >
      <AuroraBackdrop variant="hero" paused={auroraPaused} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <div className="flex flex-col items-start lg:col-span-5">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-fg-muted dark:border-amber-500/35 dark:bg-zinc-950/75">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-amber-400"
                aria-hidden="true"
              />
              <span>{t.hero.status}</span>
            </div>
          </Reveal>

          <CurtainReveal delay={0.05} className="mt-5">
            <h1 className="text-5xl font-bold tracking-[-0.03em] text-fg sm:text-6xl lg:text-7xl">
              {t.hero.name}
              <span className="text-gold">.</span>
            </h1>
          </CurtainReveal>

          <CurtainReveal delay={0.14} className="mt-2">
            <p className="font-display text-2xl italic leading-tight text-gold sm:text-3xl dark:editorial-gold-text">
              {editorialPhrase}
            </p>
          </CurtainReveal>

          <Reveal delay={0.2} className="mt-4 flex items-start gap-3">
            <span
              className="mt-1.5 h-8 w-[2px] shrink-0 bg-gold"
              aria-hidden="true"
            />
            <p className="font-mono text-xs font-medium leading-relaxed text-accent-text sm:text-sm">
              {t.hero.role}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-fg-muted sm:text-base">
              {t.hero.description}
            </p>
          </Reveal>

          <Reveal
            delay={0.28}
            className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <MagneticWrap>
              <a
                href="#kontak"
                className={buttonClasses({
                  variant: "primary",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                {t.hero.primaryCta}
              </a>
            </MagneticWrap>
            <a
              href="#karya"
              className={buttonClasses({
                variant: "outline",
                size: "lg",
                className:
                  "dark:border-amber-500/35 dark:hover:border-amber-400/75",
              })}
            >
              {t.hero.secondaryCta}
            </a>
          </Reveal>

          {/* Executive Proof Strip */}
          <dl className="mt-8 grid w-full grid-cols-3 gap-4 border-t border-border pt-6 dark:border-amber-500/25">
            {proofMetrics.map((metric) => (
              <div key={metric.value} className="min-w-0">
                <dd className="font-display text-2xl leading-none text-fg sm:text-3xl dark:text-amber-200">
                  {metric.value}
                </dd>
                <dt className="mt-1.5 font-mono text-[11px] leading-snug text-fg-muted">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Borderless Floating 3D Showcase Column */}
        <ParallaxOffset
          offset={16}
          className="flex flex-col gap-3 lg:col-span-7"
        >
          <HeroCanvas motionPaused={auroraPaused} />

          <div className="flex flex-wrap items-center justify-center gap-3">
            {showLightNudge ? (
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-amber-500/60 bg-gradient-to-r from-amber-50 via-white to-sky-50 px-5 py-2 text-xs font-semibold text-slate-900 shadow-xs transition-all hover:border-amber-600 hover:shadow-sm sm:text-sm"
              >
                <Moon
                  className="h-4 w-4 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <span>{nudgeLabel}</span>
              </button>
            ) : null}

            {isDark ? (
              <button
                type="button"
                aria-pressed={auroraPaused}
                onClick={() => setAuroraPaused((prev) => !prev)}
                className="inline-flex min-h-9 items-center gap-2 rounded-full border border-amber-500/30 bg-zinc-950/75 px-3.5 py-1 font-mono text-[11px] text-zinc-200 transition-colors hover:border-amber-400/65 hover:text-amber-200"
              >
                <span
                  aria-hidden="true"
                  className={
                    auroraPaused
                      ? "h-1.5 w-1.5 rounded-full bg-zinc-500"
                      : "h-1.5 w-1.5 rounded-full bg-emerald-400"
                  }
                />
                {auroraPaused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>
                      {lang === "id" ? "Putar Aurora" : "Play Aurora"}
                    </span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>
                      {lang === "id" ? "Jeda Aurora" : "Pause Aurora"}
                    </span>
                  </>
                )}
              </button>
            ) : null}
          </div>
        </ParallaxOffset>
      </div>

      <div className="gold-hairline absolute inset-x-0 bottom-0" />
    </section>
  );
}

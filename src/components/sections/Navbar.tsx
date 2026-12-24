"use client";

import { Menu, Moon, Sun } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

function BrandMark() {
  return (
    <span className="inline-flex items-center gap-2.5 text-fg">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0 rounded-lg border border-transparent dark:border-amber-500/45"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          className="fill-slate-900 dark:fill-zinc-900"
        />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="13"
          fontWeight="700"
          className="fill-white dark:fill-amber-300"
        >
          AR
        </text>
      </svg>
      <span className="text-lg font-bold tracking-tight">
        arjunior<span className="text-gold">.</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  const navLinks = [
    { href: "#profil", label: t.nav.profile },
    { href: "#karya", label: t.nav.projects },
    { href: "#pengalaman", label: t.nav.experience },
  ];

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b border-border dark:border-amber-500/20 backdrop-blur-md"
        style={{ backgroundColor: "var(--glass-bg)" }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="inline-flex min-h-11 items-center rounded-md md:justify-self-start"
          >
            <BrandMark />
          </a>

          {/* Mathematically centered desktop nav pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex md:justify-self-center items-center gap-1 rounded-full border border-border bg-surface/90 px-1.5 py-1 dark:border-amber-500/25 dark:bg-zinc-900/90"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-9 items-center rounded-full px-4 text-sm font-medium text-fg-muted hover:bg-surface-muted hover:text-fg dark:hover:text-amber-200 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex md:justify-self-end items-center gap-2">
            {/* Language Switcher */}
            <fieldset
              className="inline-flex items-center rounded-lg border border-border bg-surface p-0.5 dark:border-zinc-800"
              aria-label={t.nav.switchLang}
            >
              {(["id", "en"] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLang(code)}
                    className={cn(
                      "min-h-8 rounded-md px-2.5 font-mono text-xs font-semibold uppercase transition-colors",
                      active
                        ? "bg-surface-muted text-fg dark:text-amber-300"
                        : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {code}
                  </button>
                );
              })}
            </fieldset>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? t.nav.switchThemeToLight : t.nav.switchThemeToDark
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-fg hover:bg-surface-muted dark:border-amber-500/30 dark:text-amber-300 dark:hover:border-amber-400/60 transition-colors"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#kontak"
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              {t.nav.cta}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? t.nav.switchThemeToLight : t.nav.switchThemeToDark
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-fg dark:border-amber-500/30 dark:text-amber-300"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-sm font-semibold text-fg"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.menu}</span>
            </button>
          </div>
        </div>

        {/* Luxury Gold-to-Accent Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-sky-700 via-sky-500 to-amber-600 dark:from-amber-500 dark:via-amber-300 dark:to-cyan-400"
        />
      </header>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        titleId="mobile-menu-title"
        title={<BrandMark />}
        closeLabel={t.nav.closeMenu}
      >
        <div className="flex flex-col gap-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 items-center rounded-lg px-3 text-base font-semibold text-fg hover:bg-surface-muted transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-border pt-5">
            <p className="mb-2 text-xs font-medium text-fg-muted">
              {t.nav.switchLang}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(["id", "en"] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLang(code)}
                    className={cn(
                      "min-h-11 rounded-lg border font-mono text-sm font-semibold uppercase transition-colors",
                      active
                        ? "border-accent bg-accent text-accent-fg"
                        : "border-border bg-surface-muted text-fg",
                    )}
                  >
                    {code === "id" ? "Indonesia" : "English"}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              document
                .getElementById("kontak")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className={buttonClasses({
              variant: "primary",
              size: "lg",
              className: "w-full",
            })}
          >
            {t.nav.cta}
          </button>
        </div>
      </Drawer>
    </>
  );
}

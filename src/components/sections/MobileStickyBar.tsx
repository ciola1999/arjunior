"use client";

import { useEffect, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

/**
 * Thumb-zone bottom bar for mobile viewports (< md):
 * stays hidden at Hero top, slides in after scrolling past #top,
 * and hides again once #kontak enters the viewport.
 */
export function MobileStickyBar() {
  const { t } = useLanguage();
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const heroEl = document.getElementById("top");
    const contactEl = document.getElementById("kontak");

    const heroObserver = heroEl
      ? new IntersectionObserver(
          ([entry]) => {
            setPastHero(!entry.isIntersecting);
          },
          { threshold: 0.15 },
        )
      : null;

    const contactObserver = contactEl
      ? new IntersectionObserver(
          ([entry]) => {
            setContactVisible(entry.isIntersecting);
          },
          { threshold: 0.1 },
        )
      : null;

    if (heroEl && heroObserver) heroObserver.observe(heroEl);
    if (contactEl && contactObserver) contactObserver.observe(contactEl);

    return () => {
      heroObserver?.disconnect();
      contactObserver?.disconnect();
    };
  }, []);

  const visible = pastHero && !contactVisible;

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-200 md:hidden",
        visible ? "translate-y-0" : "translate-y-full pointer-events-none",
      )}
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href="#karya"
          tabIndex={visible ? 0 : -1}
          className={buttonClasses({
            variant: "outline",
            size: "md",
            className: "min-h-12 px-4 shrink-0",
          })}
        >
          {t.nav.projects}
        </a>
        <a
          href="#kontak"
          tabIndex={visible ? 0 : -1}
          className={buttonClasses({
            variant: "primary",
            size: "md",
            className: "min-h-12 flex-1",
          })}
        >
          {t.nav.cta}
        </a>
      </div>
    </div>
  );
}

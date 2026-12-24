"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { Dictionary, ScreenKey } from "@/data/i18n";
import { cn } from "@/lib/utils";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
});

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ?? canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

const DESKTOP_SCREENS: Record<"dashboard" | "students", string> = {
  dashboard: "/images/projects/school-dashboard.webp",
  students: "/images/projects/school-students.webp",
};

function FallbackShowcase({
  activeScreen,
  t,
  isDark,
}: {
  activeScreen: ScreenKey;
  t: Dictionary;
  isDark: boolean;
}) {
  const isMobileFocus = activeScreen === "mobile";
  const desktopSrc =
    activeScreen === "students"
      ? DESKTOP_SCREENS.students
      : DESKTOP_SCREENS.dashboard;

  return (
    <div className="fallback-tilt-stage flex h-full w-full items-center justify-center px-3 py-4">
      <div className="fallback-tilt-card relative flex w-full max-w-[540px] items-end justify-center">
        <div
          className={cn(
            "w-[89%] overflow-hidden rounded-xl border border-border bg-surface transition-transform duration-300 dark:border-amber-500/25",
            isDark
              ? "shadow-[0_0_42px_-16px_rgba(245,158,11,0.35)]"
              : "shadow-md",
            isMobileFocus ? "scale-[0.94] opacity-85" : "scale-100 opacity-100",
          )}
        >
          <div className="flex items-center gap-1.5 border-b border-border bg-surface-muted px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-amber-500/70" />
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-zinc-600" />
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-zinc-600" />
            <span className="ml-2 truncate font-mono text-[11px] text-fg-muted">
              arjunior.my.id • demo
            </span>
          </div>
          <img
            src={desktopSrc}
            alt={t.hero.previewCaption}
            width={1440}
            height={900}
            fetchPriority="high"
            className="aspect-[16/10] w-full object-contain bg-surface-muted"
          />
        </div>

        <div
          className={cn(
            "absolute -bottom-2 right-0 w-[26%] min-w-[96px] overflow-hidden rounded-xl border-2 border-border-input bg-surface transition-transform duration-300 dark:border-amber-400/50",
            isDark
              ? "shadow-[0_0_28px_-10px_rgba(34,211,238,0.45)]"
              : "shadow-lg",
            isMobileFocus
              ? "-translate-x-8 -translate-y-2 scale-110"
              : "translate-x-0 translate-y-0 scale-100",
          )}
        >
          <img
            src="/images/projects/school-mobile.webp"
            alt={t.hero.screens.mobile}
            width={540}
            height={1120}
            className="aspect-[9/19] w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export function HeroCanvas({
  motionPaused = false,
}: {
  motionPaused?: boolean;
}) {
  const { resolvedTheme } = useTheme();
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [mounted, setMounted] = useState(false);
  const [activeScreen, setActiveScreen] = useState<ScreenKey>("dashboard");
  const [canUse3D, setCanUse3D] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isDesktopOrTablet, setIsDesktopOrTablet] = useState(false);

  useEffect(() => {
    setMounted(true);
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewportMq = window.matchMedia("(min-width: 768px)");

    const syncCapability = () => {
      const desktopOrTablet = viewportMq.matches;
      setIsDesktopOrTablet(desktopOrTablet);
      setCanUse3D(desktopOrTablet && !motionMq.matches && isWebGLAvailable());
    };

    syncCapability();
    motionMq.addEventListener("change", syncCapability);
    viewportMq.addEventListener("change", syncCapability);

    return () => {
      motionMq.removeEventListener("change", syncCapability);
      viewportMq.removeEventListener("change", syncCapability);
    };
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerRef.current.x =
        ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.y =
        ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    },
    [],
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }, []);

  const handleDegrade = useCallback(() => {
    setCanUse3D(false);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const showBorderless3D = mounted && canUse3D && isDesktopOrTablet;
  const screenKeys: ScreenKey[] = ["dashboard", "students", "mobile"];

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(
          "relative w-full overflow-hidden",
          showBorderless3D
            ? "h-[340px] sm:h-[400px] lg:h-[500px] bg-transparent"
            : "h-[310px] sm:h-[360px] rounded-2xl border border-border bg-surface",
        )}
      >
        {showBorderless3D ? (
          <Scene3D
            activeScreen={activeScreen}
            isDark={isDark}
            isActive={isVisible && isTabVisible}
            isMobile={false}
            motionPaused={motionPaused}
            pointerRef={pointerRef}
            onDegrade={handleDegrade}
          />
        ) : (
          <FallbackShowcase activeScreen={activeScreen} t={t} isDark={isDark} />
        )}
      </div>

      {/* Single-row Screen Switcher + clean caption below */}
      <div className="flex flex-col items-center gap-2">
        <fieldset
          className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg border border-border bg-surface p-1 dark:border-amber-500/25"
          aria-label={t.hero.switcherLabel}
        >
          {screenKeys.map((key) => {
            const pressed = activeScreen === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActiveScreen(key)}
                className={cn(
                  "min-h-9 shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors",
                  pressed
                    ? "bg-accent text-accent-fg dark:bg-amber-400 dark:text-zinc-950"
                    : "text-fg-muted hover:bg-surface-muted hover:text-fg",
                )}
              >
                {t.hero.screens[key]}
              </button>
            );
          })}
        </fieldset>
        <p className="text-center text-xs text-fg-muted">
          {t.hero.previewCaption}
        </p>
      </div>
    </div>
  );
}

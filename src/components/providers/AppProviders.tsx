"use client";

import Lenis from "lenis";
import { ThemeProvider } from "next-themes";
import { type ReactNode, useEffect } from "react";
import { LanguageProvider } from "@/context/LanguageContext";

function SmoothScroll() {
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia(
      "(min-width: 900px) and (pointer: fine)",
    );
    if (motionQuery.matches || !desktopQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const stop = () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) stop();
    };
    const onDesktopChange = (event: MediaQueryListEvent) => {
      if (!event.matches) stop();
    };

    motionQuery.addEventListener("change", onMotionChange);
    desktopQuery.addEventListener("change", onDesktopChange);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      desktopQuery.removeEventListener("change", onDesktopChange);
      stop();
    };
  }, []);

  return null;
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <LanguageProvider>
        <SmoothScroll />
        {children}
      </LanguageProvider>
    </ThemeProvider>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AuroraBackdropProps {
  variant?: "hero" | "closing";
  paused?: boolean;
  className?: string;
}

/**
 * Silky Nordic Aurora Borealis curtains (emerald, teal, arctic cyan, champagne gold).
 * Uses vertical ray striations + elliptical masks so the lights read unmistakably
 * as sweeping aurora ribbons rather than faint washed-out blobs.
 * Auto-pauses via IntersectionObserver when off-screen and respects paused prop.
 */
export function AuroraBackdrop({
  variant = "hero",
  paused = false,
  className,
}: AuroraBackdropProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isPaused = paused || !inView;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-paused={isPaused ? "true" : "false"}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {/* Calm Light Mode daylight wash */}
      <div
        className="absolute inset-0 block dark:hidden"
        style={{
          background:
            variant === "hero"
              ? "radial-gradient(58% 55% at 78% 35%, rgba(2,132,199,0.08), transparent 72%), radial-gradient(46% 46% at 15% 20%, rgba(217,119,6,0.06), transparent 70%)"
              : "radial-gradient(60% 60% at 50% 85%, rgba(2,132,199,0.06), transparent 72%)",
        }}
      />

      {/* Obsidian Nordic Aurora Curtains (Dark Mode Only) */}
      <div className="absolute inset-0 hidden dark:block">
        {variant === "hero" ? (
          <>
            {/* Primary sweeping emerald-cyan aurora curtain behind 3D stage */}
            <div
              className="aurora-ribbon-a absolute -top-24 right-[-10%] h-[560px] w-[960px] blur-[44px]"
              style={{
                background:
                  "repeating-linear-gradient(100deg, transparent 0%, rgba(16,185,129,0.42) 8%, rgba(45,212,191,0.52) 15%, rgba(34,211,238,0.48) 22%, transparent 32%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 58% at 56% 44%, #000 32%, transparent 82%)",
                maskImage:
                  "radial-gradient(ellipse 68% 58% at 56% 44%, #000 32%, transparent 82%)",
              }}
            />
            {/* Secondary arctic-cyan & teal vertical silk rays */}
            <div
              className="aurora-ribbon-b absolute left-[-8%] top-[-40px] h-[520px] w-[820px] blur-[52px]"
              style={{
                background:
                  "repeating-linear-gradient(112deg, transparent 0%, rgba(34,211,238,0.34) 10%, rgba(13,148,136,0.42) 18%, transparent 30%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 65% 56% at 42% 40%, #000 28%, transparent 80%)",
                maskImage:
                  "radial-gradient(ellipse 65% 56% at 42% 40%, #000 28%, transparent 80%)",
              }}
            />
            {/* Warm champagne-gold lower horizon ribbon */}
            <div
              className="aurora-ribbon-gold absolute bottom-[-70px] left-[8%] h-[300px] w-[860px] blur-[56px]"
              style={{
                background:
                  "linear-gradient(95deg, transparent 6%, rgba(245,158,11,0.38) 32%, rgba(252,211,77,0.3) 50%, rgba(45,212,191,0.28) 72%, transparent 94%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 75% 60% at 50% 60%, #000 35%, transparent 82%)",
                maskImage:
                  "radial-gradient(ellipse 75% 60% at 50% 60%, #000 35%, transparent 82%)",
              }}
            />
          </>
        ) : (
          <>
            <div
              className="aurora-ribbon-a absolute bottom-[-90px] left-[4%] h-[420px] w-[900px] blur-[54px]"
              style={{
                background:
                  "repeating-linear-gradient(104deg, transparent 0%, rgba(16,185,129,0.36) 10%, rgba(34,211,238,0.38) 20%, transparent 32%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 70% 58% at 50% 70%, #000 32%, transparent 82%)",
                maskImage:
                  "radial-gradient(ellipse 70% 58% at 50% 70%, #000 32%, transparent 82%)",
              }}
            />
            <div
              className="aurora-ribbon-gold absolute bottom-[-90px] right-[4%] h-[340px] w-[720px] blur-[58px]"
              style={{
                background:
                  "linear-gradient(95deg, transparent 8%, rgba(245,158,11,0.34) 45%, rgba(252,211,77,0.24) 68%, transparent 94%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 70% 60% at 55% 65%, #000 35%, transparent 84%)",
                maskImage:
                  "radial-gradient(ellipse 70% 60% at 55% 65%, #000 35%, transparent 84%)",
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}

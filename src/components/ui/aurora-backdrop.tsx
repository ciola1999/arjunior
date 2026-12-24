"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AuroraBackdropProps {
  variant?: "hero" | "closing";
  paused?: boolean;
  className?: string;
}

/**
 * Silky Nordic Aurora ribbons (emerald-teal, arctic cyan, champagne gold; zero purple/pink).
 * Renders richly in Dark Mode and falls back to a quiet executive daylight wash in Light Mode.
 * Auto-pauses via IntersectionObserver when off-screen to save battery/GPU.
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

      {/* Obsidian Nordic Aurora Silk Ribbons (Dark Mode Only) */}
      <div className="absolute inset-0 hidden dark:block">
        {variant === "hero" ? (
          <>
            {/* Emerald-teal primary silk curtain sweeping behind 3D stage */}
            <div
              className="aurora-ribbon-a absolute -top-28 right-[-8%] h-[520px] w-[720px] rounded-full blur-[110px]"
              style={{
                background:
                  "conic-gradient(from 140deg at 50% 50%, rgba(13,148,136,0.52), rgba(45,212,191,0.34), rgba(34,211,238,0.42), transparent 75%)",
              }}
            />
            {/* Arctic cyan secondary sweep */}
            <div
              className="aurora-ribbon-b absolute left-[-10%] top-[12%] h-[420px] w-[580px] rounded-full blur-[120px]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(34,211,238,0.22), rgba(13,148,136,0.14) 55%, transparent 78%)",
              }}
            />
            {/* Champagne-gold horizon ribbon for warmth & luxury contrast */}
            <div
              className="aurora-ribbon-gold absolute bottom-[-120px] left-[18%] h-[320px] w-[660px] rounded-full blur-[115px]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(245,158,11,0.28), rgba(252,211,77,0.14) 48%, transparent 78%)",
              }}
            />
            {/* Diagonal sweeping silk veil across upper sky */}
            <div
              className="aurora-ribbon-a absolute -top-12 right-[12%] h-[160px] w-[760px] rounded-full blur-[65px]"
              style={{
                background:
                  "linear-gradient(105deg, transparent 8%, rgba(45,212,191,0.34) 36%, rgba(34,211,238,0.3) 56%, rgba(252,211,77,0.22) 76%, transparent 92%)",
              }}
            />
          </>
        ) : (
          <>
            <div
              className="aurora-ribbon-a absolute bottom-[-140px] left-[10%] h-[420px] w-[680px] rounded-full blur-[120px]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(13,148,136,0.32), rgba(34,211,238,0.18) 55%, transparent 80%)",
              }}
            />
            <div
              className="aurora-ribbon-gold absolute bottom-[-120px] right-[8%] h-[340px] w-[560px] rounded-full blur-[115px]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(245,158,11,0.22), transparent 75%)",
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}

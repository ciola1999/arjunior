"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { useDesktopMotion } from "@/components/ui/motion-primitives";
import { cn } from "@/lib/utils";

function Scroll3DInner({
  children,
  targetRef,
  isLast,
}: {
  children: ReactNode;
  targetRef: React.RefObject<HTMLDivElement | null>;
  isLast: boolean;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.3, 0.72, 1],
    [14, 0, 0, isLast ? 0 : -5],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.76, 1],
    [0.92, 1, 1, isLast ? 1 : 0.94],
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.3, 0.76, 1],
    [28, 0, 0, isLast ? 0 : -14],
  );
  const dimOpacity = useTransform(
    scrollYProgress,
    [0, 0.72, 1],
    [0, 0, isLast ? 0 : 0.28],
  );

  return (
    <motion.div
      style={{
        rotateX,
        scale,
        y,
        transformPerspective: 1400,
        transformOrigin: "center top",
      }}
      className="relative will-change-transform"
    >
      {children}
      {/* Progressive depth dimming when covered by subsequent cards in Dark Mode */}
      {!isLast ? (
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 hidden rounded-xl bg-black dark:block"
        />
      ) : null}
    </motion.div>
  );
}

/**
 * Scroll-driven 3D perspective deck card for "Studi Kasus Terpilih".
 * Hydration-safe: outer ref stays mounted across SSR and client transitions,
 * while useScroll lives inside Scroll3DInner mounted only on desktop fine-pointer.
 */
export function Scroll3DCard({
  children,
  index,
  total = 3,
  className,
}: {
  children: ReactNode;
  index: number;
  total?: number;
  className?: string;
}) {
  const enabled = useDesktopMotion();
  const ref = useRef<HTMLDivElement>(null);

  const stickyTopClass =
    index === 0 ? "lg:top-24" : index === 1 ? "lg:top-28" : "lg:top-32";

  return (
    <div
      ref={ref}
      className={cn(
        "relative",
        enabled && `lg:sticky ${stickyTopClass}`,
        className,
      )}
      style={{ zIndex: index + 1 }}
    >
      {enabled ? (
        <Scroll3DInner targetRef={ref} isLast={index >= total - 1}>
          {children}
        </Scroll3DInner>
      ) : (
        children
      )}
    </div>
  );
}

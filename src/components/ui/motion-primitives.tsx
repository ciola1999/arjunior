"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Desktop cinematic motion gate matching C:\dev\sekolah\DESIGN.md:
 * active only when viewport >= 900px, pointer is fine, and reduced motion is off.
 */
export function useDesktopMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia("(min-width: 900px) and (pointer: fine)");
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [prefersReduced]);

  return enabled;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const enabled = useDesktopMotion();
  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const enabled = useDesktopMotion();
  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const enabled = useDesktopMotion();
  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ParallaxInner({
  children,
  offset,
  targetRef,
}: {
  children: ReactNode;
  offset: number;
  targetRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  return <motion.div style={{ y }}>{children}</motion.div>;
}

export function ParallaxOffset({
  children,
  className,
  offset = 24,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const enabled = useDesktopMotion();
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className={className}>
      {enabled ? (
        <ParallaxInner offset={offset} targetRef={ref}>
          {children}
        </ParallaxInner>
      ) : (
        children
      )}
    </div>
  );
}

"use client";

import type { HTMLAttributes, MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  topAccent?: boolean;
  beam?: boolean;
}

/**
 * Zero-re-render pointer spotlight card with subtle gold sheen in Dark Mode.
 * Updates CSS custom properties directly on the DOM node.
 * Set `beam` on landmark cards (max 1-2 per page) for the luminous gold border sweep.
 */
export function SpotlightCard({
  children,
  className,
  topAccent = true,
  beam = false,
  onMouseMove,
  ...props
}: SpotlightCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`,
    );
    onMouseMove?.(event);
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Decorative mouse-position sheen only; does not handle clicks or keyboard actions.
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        "spotlight-card theme-surface rounded-xl border border-border bg-surface transition-all duration-200 hover:border-border-input dark:hover:border-amber-500/45",
        topAccent && !beam && "luxury-top-edge",
        beam && "gold-border-beam",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

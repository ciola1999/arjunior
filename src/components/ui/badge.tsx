import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "neutral" | "accent" | "teal";

const variantStyles: Record<BadgeVariant, string> = {
  neutral: "bg-surface-muted text-fg-muted border border-border",
  accent:
    "bg-sky-50 text-sky-800 border border-sky-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/70",
  teal: "bg-teal-50 text-teal-800 border border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/70",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "neutral",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}

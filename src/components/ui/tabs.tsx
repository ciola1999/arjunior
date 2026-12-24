"use client";

import { type KeyboardEvent, useRef } from "react";
import { cn } from "@/lib/utils";

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface TabsListProps<T extends string> {
  options: TabOption<T>[];
  activeId: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  idPrefix: string;
  className?: string;
}

export function TabsList<T extends string>({
  options,
  activeId,
  onChange,
  ariaLabel,
  idPrefix,
  className,
}: TabsListProps<T>) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const lastIndex = options.length - 1;
    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      onChange(options[nextIndex].id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex w-full sm:w-auto rounded-lg border border-border bg-surface-muted p-1 gap-1",
        className,
      )}
    >
      {options.map((opt, index) => {
        const selected = opt.id === activeId;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${opt.id}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${opt.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(opt.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              "flex-1 sm:flex-none min-h-11 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors",
              selected
                ? "bg-surface text-fg border border-border shadow-xs"
                : "text-fg-muted border border-transparent hover:text-fg",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

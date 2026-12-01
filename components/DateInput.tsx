"use client";

import * as React from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { cn } from "@/lib/utils";

function getTodayDateString(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function formatDisplayDate(value: unknown): string | null {
  if (typeof value !== "string" || !value) return null;
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

interface DateInputProps extends Omit<React.ComponentProps<"input">, "type"> {
  placeholder?: string;
  iconClassName?: string;
}

/** Preserves the original custom date field appearance while opening the native browser date picker. */
export const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
  (
    {
      className,
      iconClassName,
      placeholder = "travel date",
      min,
      value,
      onClick,
      ...props
    },
    ref,
  ) => {
    const formattedDate = formatDisplayDate(value);

    return (
      <div className="relative w-full">
        <input
          ref={ref}
          type="date"
          min={min ?? getTodayDateString()}
          value={value ?? ""}
          onClick={(e) => {
            onClick?.(e);
            try {
              e.currentTarget.showPicker?.();
            } catch {
              // Ignore in browsers that disallow showPicker on click
            }
          }}
          className="peer absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
          {...props}
        />

        <FaCalendarAlt
          aria-hidden="true"
          className={cn(
            "absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10",
            iconClassName,
          )}
        />

        <div
          aria-hidden="true"
          className={cn(
            "w-full h-12 pl-11 sm:pl-12 pr-2.5 sm:pr-4 flex items-center text-left border border-input rounded-[4px] bg-background text-sm peer-focus:border-[#f59e0b] transition-colors",
            formattedDate ? "text-foreground" : "text-muted-foreground",
            className,
          )}
        >
          <span className="block truncate">
            {formattedDate ?? placeholder}
          </span>
        </div>
      </div>
    );
  },
);
DateInput.displayName = "DateInput";

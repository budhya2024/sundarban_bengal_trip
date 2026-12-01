"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function getTodayDateString(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

type DateInputProps = Omit<React.ComponentProps<typeof Input>, "type">;

/** Native HTML date input styled consistently across booking forms, defaulting `min` to today. */
export const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
  ({ className, min, value, onClick, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        type="date"
        min={min ?? getTodayDateString()}
        value={value}
        onClick={(e) => {
          onClick?.(e);
          try {
            e.currentTarget.showPicker?.();
          } catch {
            // Ignore in browsers that disallow showPicker on click
          }
        }}
        className={cn(
          "cursor-pointer px-2.5 sm:px-3",
          !value ? "text-muted-foreground" : "text-foreground",
          className,
        )}
        {...props}
      />
    );
  },
);
DateInput.displayName = "DateInput";

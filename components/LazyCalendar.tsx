"use client";

import dynamic from "next/dynamic";
import type { CalendarProps } from "react-calendar";

const DynamicCalendar = dynamic(() => import("./CalendarWidget"), {
  ssr: false,
  loading: () => (
    <div className="w-[280px] h-[260px] flex items-center justify-center text-xs text-muted-foreground">
      Loading calendar...
    </div>
  ),
});

export function LazyCalendar(props: CalendarProps) {
  return <DynamicCalendar {...props} />;
}

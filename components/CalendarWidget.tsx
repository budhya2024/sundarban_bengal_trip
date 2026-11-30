"use client";

import Calendar, { type CalendarProps } from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function CalendarWidget(props: CalendarProps) {
  return <Calendar {...props} />;
}

"use client";

import React, { useTransition, useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import Link from "next/link";
import {
  FaSpinner,
  FaPaperPlane,
  FaCalendarAlt,
  FaUsers,
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaCheckCircle,
} from "react-icons/fa";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { BookingSchema, BookingValues } from "@/schemas/booking.schema";
import { useToast } from "@/hooks/use-toast";
import { createBooking } from "@/app/actions/home.actions";

export const SidebarBookingForm = ({ packageName }: { packageName: string }) => {
  const [isPending, startTransition] = useTransition();
  const [isSuccess, setIsSuccess] = useState(false);
  const [calOpen, setCalOpen] = useState(false);
  const calRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (calRef.current && !calRef.current.contains(e.target as Node)) {
        setCalOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const form = useForm<BookingValues>({
    resolver: zodResolver(BookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: "",
      guests: "1",
      package: packageName,
      status: "pending",
    },
  });

  useEffect(() => {
    form.setValue("package", packageName);
  }, [packageName, form]);

  const onSubmit = (values: BookingValues) => {
    startTransition(async () => {
      const res = await createBooking({ ...values, package: packageName });

      if (res.success) {
        setIsSuccess(true);
        form.reset({
          name: "",
          email: "",
          phone: "",
          date: "",
          guests: "1",
          package: packageName,
          status: "pending",
        });
      } else {
        toast({
          title: "Error",
          description: res.message || "Failed to submit booking request.",
          variant: "destructive",
        });
      }
    });
  };

  if (isSuccess) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-800 p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
          <FaCheckCircle className="w-6 h-6" />
        </div>
        <h4 className="font-display text-xl font-bold text-foreground">
          Booking Request Sent!
        </h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Thank you for inquiring about{" "}
          <span className="font-semibold text-[#064e3b] dark:text-emerald-400">
            {packageName}
          </span>
          . Our travel expert will confirm your booking within 24 hours.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full"
          onClick={() => setIsSuccess(false)}
        >
          Send Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <div className="border-t border-border/60 pt-5">
      {/* Header matching BookingModal */}
      <div className="space-y-1.5 mb-4">
        <h3 className="font-display text-2xl font-semibold text-foreground">
          Book Your Trip
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You are booking for{" "}
          <span className="font-semibold text-[#064e3b] dark:text-emerald-400">
            {packageName}
          </span>
          . Fill in your details and our travel expert will confirm your booking
          within 24 hours.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold uppercase text-muted-foreground">
                  Full Name
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Enter your full name"
                      {...field}
                      className="pl-12 h-11 rounded-sm focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold uppercase text-muted-foreground">
                  Email
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="Your email"
                      {...field}
                      className="pl-12 h-11 rounded-sm focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Phone */}
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold uppercase text-muted-foreground">
                  Phone Number
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="tel"
                      placeholder="Your phone number"
                      {...field}
                      className="pl-12 h-11 rounded-sm focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Date + Guests — side by side */}
          <div className="grid grid-cols-2 gap-3">
            {/* Travel Date — React Calendar */}
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold uppercase text-muted-foreground">
                    Travel Date
                  </FormLabel>
                  <FormControl>
                    <div className="relative" ref={calRef}>
                      <FaCalendarAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
                      <button
                        type="button"
                        onClick={() => setCalOpen((o) => !o)}
                        className={`w-full h-11 pl-10 pr-3 text-left border border-input rounded-[4px] bg-background text-sm focus:outline-none focus:ring-0 ${
                          field.value
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {field.value
                          ? new Date(field.value).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "Travel date"}
                      </button>

                      {/* Calendar popover — opens upward */}
                      {calOpen && (
                        <div className="absolute z-50 bottom-full mb-2 left-0 shadow-xl rounded-xl overflow-hidden border border-border bg-card">
                          <Calendar
                            minDate={today}
                            value={field.value ? new Date(field.value) : null}
                            onChange={(val) => {
                              if (val instanceof Date) {
                                const yyyy = val.getFullYear();
                                const mm = String(val.getMonth() + 1).padStart(
                                  2,
                                  "0"
                                );
                                const dd = String(val.getDate()).padStart(
                                  2,
                                  "0"
                                );
                                field.onChange(`${yyyy}-${mm}-${dd}`);
                              }
                              setCalOpen(false);
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Guests */}
            <FormField
              control={form.control}
              name="guests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-semibold uppercase text-muted-foreground">
                    Guests
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <FaUsers className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        min="1"
                        placeholder="Guests"
                        {...field}
                        className="pl-10 h-11 rounded-sm focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Trust row */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground pt-1">
            <span className="flex items-center gap-1">
              <FaCheckCircle className="text-emerald-600 w-3 h-3" />
              No payment required
            </span>
            <span className="flex items-center gap-1">
              <FaCheckCircle className="text-emerald-600 w-3 h-3" />
              Callback within 24 hours
            </span>
            <span className="flex items-center gap-1">
              <FaCheckCircle className="text-emerald-600 w-3 h-3" />
              WhatsApp support
            </span>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isPending}
            className="w-full h-12 rounded-sm text-base text-white font-semibold bg-[#064e3b] hover:bg-[#003c2f] transition-all duration-300"
          >
            {isPending ? (
              <>
                <FaSpinner className="w-4 h-4 mr-2 animate-spin" />
                Confirming...
              </>
            ) : (
              <>
                <FaPaperPlane className="w-3.5 h-3.5 mr-2" />
                Book Now
              </>
            )}
          </Button>

          <Button
            variant="outline"
            className="w-full h-10 text-sm font-medium rounded-sm"
            asChild
          >
            <Link href="/contact">Need a Custom Tour?</Link>
          </Button>
        </form>
      </Form>
    </div>
  );
};

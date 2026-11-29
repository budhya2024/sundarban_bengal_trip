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
      guests: "2",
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
          guests: "2",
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
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-800 p-5 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
          <FaCheckCircle className="w-6 h-6" />
        </div>
        <h4 className="font-semibold text-base text-foreground">
          Booking Request Sent!
        </h4>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Thank you for inquiring about <strong>{packageName}</strong>. Our
          team will contact you shortly to confirm your trip.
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
      <h4 className="font-semibold text-base text-foreground mb-3 text-center">
        Book This Tour Package
      </h4>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          {/* Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <FaUser className="w-3.5 h-3.5 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <Input
                      placeholder="Full Name *"
                      className="pl-9 h-10 text-sm"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          {/* Phone */}
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <FaPhoneAlt className="w-3.5 h-3.5 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <Input
                      type="tel"
                      placeholder="Phone / WhatsApp *"
                      className="pl-9 h-10 text-sm"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <FaEnvelope className="w-3.5 h-3.5 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <Input
                      type="email"
                      placeholder="Email Address *"
                      className="pl-9 h-10 text-sm"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          {/* Date & Guests */}
          <div className="grid grid-cols-2 gap-2.5">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <div className="relative" ref={calRef}>
                    <FaCalendarAlt className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
                    <Input
                      readOnly
                      placeholder="Travel Date *"
                      value={field.value}
                      onClick={() => setCalOpen((prev) => !prev)}
                      className="pl-8 h-10 text-xs sm:text-sm cursor-pointer bg-background"
                    />
                    {calOpen && (
                      <div className="absolute left-0 bottom-full mb-2 z-50 bg-background border border-border rounded-xl shadow-xl p-2 w-[280px]">
                        <Calendar
                          minDate={today}
                          onChange={(val) => {
                            if (val instanceof Date) {
                              const formatted = val.toLocaleDateString("en-GB");
                              field.onChange(formatted);
                              setCalOpen(false);
                            }
                          }}
                          className="!border-0 !w-full text-xs rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="guests"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <FaUsers className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <Input
                        type="number"
                        min={1}
                        placeholder="Guests *"
                        className="pl-8 h-10 text-xs sm:text-sm"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />
          </div>

          <Button
            type="submit"
            variant="hero"
            disabled={isPending}
            className="w-full h-11 text-sm font-semibold rounded-lg mt-1"
          >
            {isPending ? (
              <>
                <FaSpinner className="w-4 h-4 mr-2 animate-spin" />
                Sending...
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
            className="w-full h-10 text-sm font-medium rounded-lg"
            asChild
          >
            <Link href="/contact">Need a Custom Tour?</Link>
          </Button>
        </form>
      </Form>
    </div>
  );
};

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
import { CheckCircle2 } from "lucide-react";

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
      guests: "2",
      package: packageName,
      status: "pending",
    },
  });

  const emailValue = form.watch("email");
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue || "");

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
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-5 text-center space-y-2.5">
        <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
          <FaCheckCircle className="w-5 h-5" />
        </div>
        <h4 className="font-display text-lg font-bold text-foreground">
          Booking Request Sent!
        </h4>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Thank you for inquiring about{" "}
          <span className="font-semibold text-primary">{packageName}</span>. Our
          travel expert will confirm your booking within 24 hours.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full rounded-[4px]"
          onClick={() => setIsSuccess(false)}
        >
          Send Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2.5">
        {/* Your Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-xs font-medium text-foreground">
                Your Name <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Enter your full name"
                    {...field}
                    className="pl-9 h-10 rounded-[4px] focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none"
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        {/* Phone Number */}
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-xs font-medium text-foreground">
                Phone Number <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <FaPhoneAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    type="tel"
                    placeholder="9876543210"
                    {...field}
                    className="pl-9 h-10 rounded-[4px] focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none"
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        {/* Email Address */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-xs font-medium text-foreground">
                Email Address <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="your.email@gmail.com"
                    {...field}
                    className="pl-9 pr-9 h-10 rounded-[4px] focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none"
                  />
                  {isEmailValid && (
                    <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                  )}
                </div>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        {/* Travel Date + Guests — side by side */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Travel Date */}
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs font-medium text-foreground">
                  Travel Date <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <div className="relative" ref={calRef}>
                    <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-primary pointer-events-none z-10" />
                    <button
                      type="button"
                      onClick={() => setCalOpen((o) => !o)}
                      className={`w-full h-10 pl-8 pr-2.5 text-left border border-input rounded-[4px] bg-background text-sm focus:outline-none focus:ring-0 truncate ${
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
                        : "Select Date"}
                    </button>

                    {/* Calendar popover — opens upward */}
                    {calOpen && (
                      <div className="absolute z-50 bottom-full mb-2 left-0 shadow-xl rounded-lg overflow-hidden border border-border bg-card">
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
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          {/* Guests */}
          <FormField
            control={form.control}
            name="guests"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs font-medium text-foreground">
                  Guests <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <FaUsers className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <Input
                      type="number"
                      min="1"
                      placeholder="2"
                      {...field}
                      className="pl-8 h-10 rounded-[4px] focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none"
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isPending}
          className="w-full h-11 rounded-[4px] text-sm text-white font-semibold bg-[#064e3b] hover:bg-[#003c2f] transition-all duration-300 mt-1"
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
          className="w-full h-10 text-sm font-medium rounded-[4px]"
          asChild
        >
          <Link href="/contact">Need a Custom Tour?</Link>
        </Button>
      </form>
    </Form>
  );
};

"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Button, ButtonProps } from "@/components/ui/button";

const BookingModalContent = dynamic(() => import("./BookingModalContent"), {
  ssr: false,
  loading: () => (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
    >
      <div className="w-[95%] max-w-[420px] rounded-3xl bg-background p-6 shadow-lg border text-center space-y-2">
        <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-[#064e3b] border-t-transparent" />
        <p className="text-sm font-medium text-foreground">
          Opening booking form...
        </p>
      </div>
    </div>
  ),
});

interface BookingModalProps {
  packageName: string;
  triggerLabel?: string;
  triggerVariant?: ButtonProps["variant"];
  triggerClassName?: string;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  hideTrigger?: boolean;
  showPackageSelect?: boolean;
}

export const BookingModal = ({
  packageName,
  triggerLabel = "Book Now",
  triggerVariant = "hero",
  triggerClassName = "w-full",
  isOpen,
  onOpenChange,
  hideTrigger = false,
  showPackageSelect = false,
}: BookingModalProps) => {
  const [internalBookingOpen, setInternalBookingOpen] = useState(false);

  const bookingOpen = isOpen !== undefined ? isOpen : internalBookingOpen;

  const handleOpenChange = (open: boolean) => {
    if (onOpenChange) onOpenChange(open);
    if (isOpen === undefined) setInternalBookingOpen(open);
  };

  return (
    <>
      {!hideTrigger && (
        <Button
          type="button"
          variant={triggerVariant}
          size="lg"
          className={triggerClassName}
          onClick={() => handleOpenChange(true)}
        >
          {triggerLabel}
        </Button>
      )}

      {bookingOpen && (
        <BookingModalContent
          packageName={packageName}
          open={bookingOpen}
          onOpenChange={handleOpenChange}
          showPackageSelect={showPackageSelect}
        />
      )}
    </>
  );
};

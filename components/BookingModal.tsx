"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Button, ButtonProps } from "@/components/ui/button";

const BookingModalContent = dynamic(() => import("./BookingModalContent"), {
  ssr: false,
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

"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { CalendarCheck, Tag, X } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";

export const MobileCallbackBar = () => {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  if (pathname?.includes("admin") || isDismissed) return null;

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 md:bottom-5 md:right-5 md:left-auto z-40">
        <div className="relative bg-card/95 backdrop-blur-md border-t md:border border-border shadow-elevated px-3.5 py-2.5 md:px-4 md:py-3 flex items-center justify-between gap-3 md:gap-5 rounded-none md:rounded-lg">
          {/* Top-Middle Close Button */}
          <button
            type="button"
            onClick={() => setIsDismissed(true)}
            aria-label="Close bar"
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-card border border-border shadow-md flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="min-w-0">
            <p className="text-[11px] text-muted-foreground leading-tight">
              Explore Sundarban Delta
            </p>
            <p className="text-sm font-bold text-foreground leading-tight mt-0.5 truncate">
              Best Tour Packages
            </p>
            <span className="mt-1 inline-flex items-center gap-1 rounded-[4px] bg-secondary px-2 py-0.5 text-[10px] font-semibold text-secondary-foreground">
              <Tag className="w-2.5 h-2.5" />
              Upto 20% OFF
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="relative overflow-hidden shrink-0 inline-flex items-center gap-1.5 rounded-[4px] bg-[#064e3b] hover:bg-[#003c2f] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            <span className="shine" />
            <CalendarCheck className="w-3.5 h-3.5 shrink-0 relative z-10" />
            <span className="relative z-10">Book Your Trip</span>
          </button>
        </div>
      </div>

      <BookingModal
        packageName=""
        showPackageSelect
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        hideTrigger
      />
    </>
  );
};

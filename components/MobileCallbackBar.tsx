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
      <div className="fixed max-md:bottom-0 max-md:left-0 max-md:right-0 md:bottom-5 md:right-5 z-50">
        <div className="relative bg-card/95 backdrop-blur-md border-t md:border border-border/80 shadow-elevated md:shadow-2xl px-3.5 py-2.5 md:px-5 md:py-3.5 flex items-center justify-between gap-3 md:gap-6 rounded-none md:rounded-2xl">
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
            <p className="text-[11px] md:text-xs text-muted-foreground leading-tight">
              Explore Sundarban Delta
            </p>
            <p className="text-sm md:text-base font-bold text-foreground leading-tight mt-0.5 truncate">
              Best Tour Packages
            </p>
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-[4px] md:rounded-md bg-secondary px-2 py-0.5 text-[10px] md:text-[11px] font-semibold text-secondary-foreground">
              <Tag className="w-2.5 h-2.5 md:w-3 md:h-3" />
              Upto 20% OFF
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="relative overflow-hidden shrink-0 inline-flex items-center gap-2 rounded-[4px] md:rounded-xl bg-[#064e3b] hover:bg-[#003c2f] text-white px-4 py-2.5 md:px-5 md:py-3 text-xs md:text-sm font-semibold shadow-sm transition-colors"
          >
            <span className="shine" />
            <span className="relative z-10 w-5 h-5 md:w-6 md:h-6 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <CalendarCheck className="w-3 h-3 md:w-3.5 md:h-3.5" />
            </span>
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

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
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
        <div className="bg-card/95 backdrop-blur-md border-t border-border shadow-elevated px-3 py-2.5 flex items-center justify-between gap-2 rounded-none">
          <div className="min-w-0">
            <p className="text-[11px] text-muted-foreground leading-tight">
              Plan your dream trip
            </p>
            <p className="text-sm font-bold text-foreground leading-tight mt-0.5 truncate">
              Free Expert Quote
            </p>
            <span className="mt-1 inline-flex items-center gap-1 rounded-[4px] bg-secondary px-2 py-0.5 text-[10px] font-semibold text-secondary-foreground">
              <Tag className="w-2.5 h-2.5" />
              Upto 20% OFF
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#064e3b] hover:bg-[#003c2f] text-white px-3.5 py-2.5 text-xs font-semibold shadow-sm transition-colors"
            >
              <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Book Your Trip</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDismissed(true)}
              aria-label="Close bar"
              className="w-8 h-8 rounded-[4px] border border-border/80 bg-muted/50 hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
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

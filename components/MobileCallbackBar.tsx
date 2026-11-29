"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { PhoneCall, Tag } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";

export const MobileCallbackBar = () => {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (pathname?.includes("admin")) return null;

  return (
    <>
      <div className="fixed bottom-2.5 left-2.5 right-2.5 z-40 md:hidden">
        <div className="bg-card/95 backdrop-blur-md border border-border/80 rounded-2xl shadow-elevated px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] text-muted-foreground leading-tight">
              Plan your dream trip
            </p>
            <p className="text-sm font-bold text-foreground leading-tight mt-0.5 truncate">
              Free Expert Quote
            </p>
            <span className="mt-1 inline-flex items-center gap-1 rounded-[4px] bg-secondary px-2 py-0.5 text-[10px] font-semibold text-secondary-foreground">
              <Tag className="w-2.5 h-2.5" />
              Upto 30% OFF
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-[#064e3b] hover:bg-[#003c2f] text-white px-3.5 py-2.5 text-xs font-semibold shadow-sm transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" />
            <span>Request a Call Back</span>
          </button>
        </div>
      </div>

      <BookingModal
        packageName="Sundarban Tour Package"
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        hideTrigger
      />
    </>
  );
};

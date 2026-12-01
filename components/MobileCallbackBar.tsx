"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CalendarCheck, Tag } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";

export const MobileCallbackBar = () => {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const isHiddenRoute =
    pathname?.includes("admin") || pathname?.startsWith("/packages/");

  useEffect(() => {
    setIsModalOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isHiddenRoute) {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [isHiddenRoute]);

  if (isHiddenRoute) return null;

  const showBar = isVisible && !isModalOpen;

  return (
    <>
      <div
        style={{ position: "fixed" }}
        className={`fixed bottom-0 left-0 right-0 md:left-auto md:bottom-4 md:right-4 z-40 transition-all duration-500 ease-out ${showBar
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-[150%] opacity-0 pointer-events-none"
          }`}
      >
        <div className="relative overflow-hidden bg-[#064e3b] text-white border-t md:border border-emerald-700/60 shadow-elevated md:shadow-2xl px-3.5 py-2.5 md:px-5 md:py-3.5 flex items-center justify-between gap-3 md:gap-5 rounded-none md:rounded-sm">
          <span className="shine" />

          <div className="min-w-0 relative z-10">
            <p className="text-[11px] md:text-xs text-emerald-100/80 leading-tight">
              Explore Sundarban Delta
            </p>
            <p className="text-sm md:text-base font-bold text-white leading-tight mt-0.5 truncate">
              Best Tour Packages
            </p>
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-[4px] md:rounded-md bg-secondary px-2 py-0.5 text-[10px] md:text-[11px] font-semibold text-secondary-foreground">
              <Tag className="w-2.5 h-2.5 md:w-3 md:h-3" />
              Upto 20% OFF
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0 relative z-10">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-[4px] md:rounded-xl bg-white hover:bg-emerald-50 text-[#064e3b] px-3.5 py-2.5 md:px-4 md:py-2.5 text-xs md:text-sm font-semibold shadow-sm transition-colors"
            >
              <span className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#064e3b]/10 flex items-center justify-center shrink-0">
                <CalendarCheck className="w-3 h-3 md:w-3.5 md:h-3.5" />
              </span>
              <span>Book Your Trip</span>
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

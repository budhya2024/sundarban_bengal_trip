"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ClipboardEdit } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";

export const DesktopCustomTourButton = () => {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (pathname?.includes("admin")) return null;

  return (
    <>
      <div className="hidden md:block fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-[#064e3b] hover:bg-[#003c2f] text-white px-5 py-3 text-sm font-semibold shadow-elevated border border-white/15 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          <span className="shine" />
          <ClipboardEdit className="w-4 h-4 text-secondary shrink-0 relative z-10" />
          <span className="relative z-10">Custom Tour — Fill the Form</span>
        </button>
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

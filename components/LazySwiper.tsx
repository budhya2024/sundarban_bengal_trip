"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { SwiperInnerProps } from "./SwiperInner";

const SwiperInner = dynamic(() => import("./SwiperInner"), {
  ssr: false,
});

interface LazySwiperProps extends SwiperInnerProps {
  fallbackGridClassName?: string;
}

export function LazySwiper({
  slides,
  fallbackGridClassName = "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 [&>*:nth-child(n+2)]:hidden md:[&>*:nth-child(n+2)]:block md:[&>*:nth-child(n+3)]:hidden xl:[&>*:nth-child(n+3)]:block xl:[&>*:nth-child(n+4)]:hidden",
  ...swiperProps
}: LazySwiperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldMountSwiper, setShouldMountSwiper] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldMountSwiper) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMountSwiper(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMountSwiper]);

  return (
    <div ref={containerRef}>
      {shouldMountSwiper ? (
        <SwiperInner slides={slides} {...swiperProps} />
      ) : (
        <div className={fallbackGridClassName}>
          {slides.map((slide, idx) => (
            <div key={idx} className="h-full min-w-0">
              {slide}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

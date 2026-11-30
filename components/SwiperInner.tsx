"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export interface SwiperInnerProps {
  slides: React.ReactNode[];
  autoplayDelay?: number;
  enablePagination?: boolean;
  loop?: boolean;
  spaceBetween?: number;
  breakpoints?: Record<number, { slidesPerView: number; slidesPerGroup?: number }>;
  className?: string;
  slideClassName?: string;
}

export default function SwiperInner({
  slides,
  autoplayDelay = 4000,
  enablePagination = false,
  loop = false,
  spaceBetween = 20,
  breakpoints,
  className = "",
  slideClassName = "!h-auto p-1",
}: SwiperInnerProps) {
  const modules = enablePagination ? [Autoplay, Pagination] : [Autoplay];

  return (
    <Swiper
      modules={modules}
      autoplay={{ delay: autoplayDelay, disableOnInteraction: false }}
      pagination={enablePagination ? { clickable: true } : false}
      loop={loop}
      spaceBetween={spaceBetween}
      slidesPerGroup={1}
      className={className}
      breakpoints={breakpoints}
    >
      {slides.map((slide, idx) => (
        <SwiperSlide key={idx} className={slideClassName}>
          {slide}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

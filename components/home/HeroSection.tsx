"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/assets/house-boat.jpeg",
    title: "2N/3D Sundarban Tour Package",
    rating: "4.9",
    reviews: "900+ Google Reviews",
    price: "5,499",
    oldPrice: "6,499",
    offer: "Save up to ₹1,000 Book Today!",
  },
  {
    id: 2,
    image: "/assets/sonarbanglahotel.jpg",
    title: "1 Day  Sundarban Tour Package",
    rating: "4.8",
    reviews: "700+ Google Reviews",
    price: "2,499",
    oldPrice: "2,799",
    offer: "Save up to ₹300 Book Today!",
  },
  {
    id: 3,
    image: "/assets/tiger-photo.jpg",
    title: "1N/2D Weekend Sundarban Tour",
    rating: "4.9",
    reviews: "500+ Google Reviews",
    price: "3,999",
    oldPrice: "4,499",
    offer: "Save up to ₹500 Book Today!",
  },
];

export const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const visibleSlides = hasMounted ? slides : [slides[0]];

  return (
    <section className="relative overflow-hidden h-[340px] md:h-[80vh]">
      {visibleSlides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 h-full w-full transition-opacity duration-700 ease-in-out ${
              isActive
                ? "opacity-100 z-10 pointer-events-auto"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image: slide 0 prioritized for LCP */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              fetchPriority={index === 0 ? "high" : "low"}
              loading={index === 0 ? "eager" : "lazy"}
              quality={72}
              sizes="100vw"
              className="object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/70" />

            {/* Content */}
            <div className="relative z-10 container mx-auto h-full flex items-center px-4">
              <div className="max-w-md text-white mt-20">
                <h2 className="text-2xl sm:text-4xl xl:text-5xl lg:text-6xl font-bold leading-tight mb-3 md:mb-5">
                  {slide.title}
                </h2>

                {/* Rating */}
                <p className="flex gap-1.5 items-center mb-6 md:mb-8 text-sm md:text-lg">
                  <Star size={15} className="fill-yellow-400 text-yellow-400" />
                  <strong className="text-yellow-400">{slide.rating}</strong>
                  <span className="text-white/80">({slide.reviews})</span>
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getAllGalleryItems } from "@/app/actions/gallery.actions";
import { GalleryType } from "@/db/schema";

const MASONRY_LAYOUT = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
];

export const GallerySection = () => {
  const [galleryImages, setGalleryImages] = useState<GalleryType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGalleryImages = async () => {
      const { success, data } = await getAllGalleryItems(5);
      if (success && data) {
        setGalleryImages(data);
      }
      setLoading(false);
    };
    fetchGalleryImages();
  }, []);

  return (
    <section className="py-10 md:py-16">
      <div className="container">
        {/* Header */}
        <div
          className="text-center mb-8 md:mb-12"
        >
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            Gallery
          </span>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mt-2 mb-4">
            Sundarban Jungle Safari Moments
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore the stunning wildlife and breathtaking landscapes captured
            by our travelers.
          </p>
        </div>

        {/* Gallery Grid — Desktop 5 Photo Masonry Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px] sm:auto-rows-[200px] md:auto-rows-[220px]">
          {loading
            ? MASONRY_LAYOUT.map((span, i) => (
              <div
                key={i}
                className={`
                    ${span} 
                    rounded-xl 
                    bg-slate-300/80 
                    border border-slate-200 
                    animate-pulse 
                    relative overflow-hidden
                  `}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
              </div>
            ))
            : galleryImages.slice(0, 5).map((image, index) => {
              const spanClass =
                MASONRY_LAYOUT[index] || "col-span-1 row-span-1";

              return (
                <div
                  key={image.id}
                  className={`${spanClass} relative rounded-xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-shadow`}
                >
                  <Image
                    src={image.url}
                    alt={
                      image.title
                        ? `${image.title} — Sundarban Jungle Safari`
                        : `Sundarban Jungle Safari moment ${index + 1}`
                    }
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 768px) 100vw, 50vw"
                        : "(max-width: 768px) 50vw, 25vw"
                    }
                    quality={75}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-4 border border-white/40 rounded-lg scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 text-center">
                    <span className="text-white font-semibold text-lg drop-shadow-md">
                      {image.title}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>

        {/* View All CTA */}
        {!loading && (
          <div
            className="text-center mt-12"
          >
            <Button variant="hero" size="lg" asChild>
              <Link href="/gallery">View Full Gallery</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};


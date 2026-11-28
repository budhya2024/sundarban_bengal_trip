"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import {
  X,
  ImageOff,
  RefreshCcw,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { GalleryType } from "@/db/schema";

const ITEMS_PER_LOAD = 16;

// Staggered masonry aspect-ratio rhythm so cards form an authentic Pinterest waterfall
const MASONRY_ASPECTS = [
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[4/3]",
  "aspect-[2/3]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[5/4]",
  "aspect-[3/4]",
];

const GalleryPage = ({
  galleryItems,
  categories,
}: {
  galleryItems: GalleryType[];
  categories: string[];
}) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [columnCount, setColumnCount] = useState(4);
  const observerTarget = useRef<HTMLDivElement | null>(null);

  // Responsive masonry column count (2 mobile, 3 tablet, 4 desktop)
  useEffect(() => {
    const updateColumns = () => {
      const w = window.innerWidth;
      if (w < 640) setColumnCount(2);
      else if (w < 1024) setColumnCount(3);
      else setColumnCount(4);
    };
    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  // Normalize and deduplicate categories
  const normalizedCategories = useMemo(() => {
    const set = new Set<string>();
    set.add("all");
    categories.forEach((c) => {
      if (c && typeof c === "string") {
        set.add(c.trim().toLowerCase());
      }
    });
    return Array.from(set);
  }, [categories]);

  // Reset visible count when category changes
  useEffect(() => {
    setVisibleCount(ITEMS_PER_LOAD);
  }, [selectedCategory]);

  const filteredImages = useMemo(() => {
    if (selectedCategory.toLowerCase() === "all") {
      return galleryItems;
    }
    return galleryItems.filter(
      (img) => (img.category || "").toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [galleryItems, selectedCategory]);

  const visibleImages = useMemo(
    () => filteredImages.slice(0, visibleCount),
    [filteredImages, visibleCount]
  );

  // Distribute items left-to-right into columns for true masonry order
  const masonryColumns = useMemo(() => {
    const cols: { image: GalleryType; index: number }[][] = Array.from(
      { length: columnCount },
      () => []
    );
    visibleImages.forEach((image, index) => {
      cols[index % columnCount].push({ image, index });
    });
    return cols;
  }, [visibleImages, columnCount]);

  const hasMore = visibleCount < filteredImages.length;
  const currentLightboxItem =
    lightboxIndex !== null ? visibleImages[lightboxIndex] : null;

  // Infinite scroll listener using IntersectionObserver
  useEffect(() => {
    const currentTarget = observerTarget.current;
    if (!currentTarget || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) =>
              Math.min(prev + ITEMS_PER_LOAD, filteredImages.length)
            );
            setIsLoadingMore(false);
          }, 200);
        }
      },
      { rootMargin: "300px", threshold: 0.1 }
    );

    observer.observe(currentTarget);

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, filteredImages.length, isLoadingMore]);

  // Lightbox keyboard navigation (Esc, Left, Right)
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev !== null && prev > 0 ? prev - 1 : visibleImages.length - 1
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev !== null && prev < visibleImages.length - 1 ? prev + 1 : 0
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, visibleImages.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) =>
      prev !== null && prev > 0 ? prev - 1 : visibleImages.length - 1
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) =>
      prev !== null && prev < visibleImages.length - 1 ? prev + 1 : 0
    );
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <PageHeader
        title="Sundarban Photo Gallery"
        subtitle="Explore breathtaking moments from the Sundarban delta: majestic wildlife, dense mangroves, traditional boat cruises, and golden river sunsets."
        backgroundImage="/assets/house-boat.jpeg"
      />

      <section className="py-8 md:py-16">
        <div className="container px-4 sm:px-6">
          {/* Pinterest-style Category Filter Bar */}
          {galleryItems.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 md:mb-12">
              {normalizedCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold capitalize transition-all duration-200 ${
                      isActive
                        ? "bg-emerald-700 text-white shadow-md shadow-emerald-700/25 scale-105"
                        : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground hover:scale-102"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}

          {/* Pinterest Masonry Grid */}
          {visibleImages.length > 0 ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 items-start">
                {masonryColumns.map((column, colIdx) => (
                  <div key={colIdx} className="flex flex-col gap-3 sm:gap-4">
                    {column.map(({ image, index }) => {
                      const aspectClass =
                        MASONRY_ASPECTS[index % MASONRY_ASPECTS.length];
                      return (
                        <div
                          key={image.id || index}
                          className={`group relative ${aspectClass} w-full rounded-2xl overflow-hidden bg-muted/30 border border-border/40 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer`}
                          onClick={() => setLightboxIndex(index)}
                        >
                          <img
                            src={image.url}
                            alt={image.title || "Sundarban Trip Photo"}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />

                          {/* Pinterest Hover Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 sm:p-4">
                            {/* Top Badges */}
                            <div className="flex items-center justify-between">
                              {image.category && (
                                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider bg-white/95 text-slate-900 px-2.5 py-1 rounded-full shadow backdrop-blur-sm">
                                  {image.category}
                                </span>
                              )}
                              <button
                                type="button"
                                className="w-8 h-8 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110 ml-auto"
                                title="View Full Photo"
                                aria-label="View Full Photo"
                              >
                                <Maximize2 className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Bottom Title */}
                            {image.title && (
                              <div>
                                <h4 className="text-white text-xs sm:text-sm font-semibold leading-snug drop-shadow line-clamp-2">
                                  {image.title}
                                </h4>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* INFINITE SCROLL TRIGGER & SPINNER */}
              {hasMore ? (
                <div
                  ref={observerTarget}
                  className="flex items-center justify-center gap-2 mt-8 md:mt-16 text-emerald-700 dark:text-emerald-400 font-medium"
                >
                  <Loader2 className="w-6 h-6 animate-spin text-emerald-700 dark:text-emerald-400" />
                  <span>Loading more photos...</span>
                </div>
              ) : (
                filteredImages.length > ITEMS_PER_LOAD && (
                  <div className="text-center mt-8 md:mt-16 text-muted-foreground text-sm font-medium">
                    Showing all {filteredImages.length} photos
                  </div>
                )
              )}
            </>
          ) : (
            /* EMPTY STATE */
            <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-muted rounded-3xl">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                <ImageOff className="w-10 h-10 text-muted-foreground/40" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                {galleryItems.length === 0
                  ? "Gallery is Empty"
                  : `No photos in "${selectedCategory}"`}
              </h3>
              <p className="text-muted-foreground max-w-xs mb-8 text-sm">
                {galleryItems.length === 0
                  ? "We are currently updating our collection. Please check back later."
                  : `We couldn't find any photos under ${selectedCategory}.`}
              </p>

              {galleryItems.length > 0 && (
                <button
                  onClick={() => setSelectedCategory("all")}
                  className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold hover:underline text-sm"
                >
                  <RefreshCcw size={16} />
                  View All Photos
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal with Carousel Controls & Keyboard Nav */}
      {currentLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Bar with title, category and close */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-20 pointer-events-none">
            <div className="flex items-center gap-3 pointer-events-auto">
              <span className="text-xs uppercase tracking-wider font-semibold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                {currentLightboxItem.category || "Sundarban"}
              </span>
              <span className="text-xs text-white/70">
                {(lightboxIndex ?? 0) + 1} of {visibleImages.length}
              </span>
            </div>
            <button
              className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors pointer-events-auto"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Previous Button */}
          <button
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all hover:scale-110 z-20"
            onClick={handlePrev}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          {/* Image & Caption */}
          <div
            className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentLightboxItem.url}
              alt={currentLightboxItem.title}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
            />
            {currentLightboxItem.title && (
              <p className="mt-4 text-center text-white/90 text-sm sm:text-base font-medium max-w-xl">
                {currentLightboxItem.title}
              </p>
            )}
          </div>

          {/* Next Button */}
          <button
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all hover:scale-110 z-20"
            onClick={handleNext}
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>
        </div>
      )}

      <Footer />
    </main>
  );
};

export default GalleryPage;

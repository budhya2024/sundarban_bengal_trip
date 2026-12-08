"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";


const GALLERY_IMAGES = [
  { src: "/assets/sundarbantourphoto.webp", caption: "Sundarban Tour — Real Moments" },
  { src: "/assets/group-tour-sundarban.webp", caption: "Group Tour in Sundarban" },
  { src: "/assets/houseboat.webp", caption: "Houseboat Cruise on the River" },
  { src: "/assets/house-boat.webp", caption: "Overnight Stay on Houseboat" },
  { src: "/assets/mangrove.webp", caption: "Deep Mangrove Waterways" },
  { src: "/assets/pickup.webp", caption: "Pickup & Drop Service" },
  { src: "/assets/Sundarban-tour-booking.webp", caption: "Book Your Sundarban Adventure" },
  { src: "/assets/sundarban-tour-cost.webp", caption: "Affordable Sundarban Packages" },
  { src: "/assets/bestsundarbantourpackage.webp", caption: "Best Sundarban Tour Package" },
  { src: "/assets/hotel-room-1.webp", caption: "Resort Accommodation" },
  { src: "/assets/hotel-bedroom.webp", caption: "Comfortable Stay at the Resort" },
  { src: "/assets/sonar-bangla-hotel-cottage.webp", caption: "Beautiful Resort View" },
  { src: "/assets/sundarban-lunch-menu.webp", caption: "Freshly Prepared Tour Meals" },
  { src: "/assets/couples-and-groups.webp", caption: "Couples & Group Tours Available" },
];

export const TourGallerySlider = () => {
  return (
    <div data-aos="fade-up" className="space-y-3">
      <div className="relative rounded-xl overflow-hidden shadow-elevated group">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade, Keyboard]}
          keyboard={{ enabled: true }}
          effect="fade"
          autoplay={{ delay: 3200, disableOnInteraction: false }}

          navigation={{
            nextEl: ".gallery-next",
            prevEl: ".gallery-prev",
          }}
          loop={true}
          className="w-full"
        >
          {GALLERY_IMAGES.map((img, idx) => (
            <SwiperSlide key={idx}>
              <div className="relative w-full h-56 sm:h-72 md:h-80">
                <Image
                  src={img.src}
                  alt={`${img.caption} — Sundarban Bengal Trip`}
                  fill
                  loading="lazy"
                  quality={75}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                {/* Caption pill */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="inline-block text-white text-sm font-medium">
                    {img.caption}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Prev / Next — visible on touch & desktop hover */}
        <button
          type="button"
          className="gallery-prev absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-[4px] bg-white/20 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-white/40 cursor-pointer"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          className="gallery-next absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-[4px] bg-white/20 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-white/40 cursor-pointer"
          aria-label="Next photo"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

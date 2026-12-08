"use client";

import Image from "next/image";

const menus = [
  {
    id: 1,
    name: "Mutton Curry",
    image: "/assets/Punjabi-Mutton-Curry-5.webp",
  },
  {
    id: 2,
    name: "Chicken Kosha",
    image: "/assets/ChickenKosha.webp",
  },
  {
    id: 3,
    name: "Bhetki Curry",
    image: "/assets/Bhetki-Curry.webp",
  },
  {
    id: 4,
    name: "Prawn Malai Curry",
    image: "/assets/Prawn-Malai-Curry.webp",
  },
  {
    id: 5,
    name: "Crab Kalia",
    image: "/assets/Crab-Kalia.webp",
  },
  {
    id: 6,
    name: "Ilish Sorshe",
    image: "/assets/Ilish-Sorshe.webp",
  },
  {
    id: 7,
    name: "Doi Ilish",
    image: "/assets/DoiIlish.webp",
  },
  {
    id: 8,
    name: "Ilish Vapa",
    image: "/assets/Ilish_Bhapa_Shorshe.webp",
  },
];

export default function HotelMenu() {
  return (
    <section className="py-10 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            Our Special Menu
          </span>

          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mt-2 mb-3">
            Best Sundarban Menu
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Authentic Bengali cuisine is a highlight of every Sundarban tour
            from Kolkata. Enjoy freshly prepared local dishes infused with the
            traditional flavors of Bengal.
          </p>
        </div>

        <div className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2">
          {menus.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[220px] md:w-[300px] snap-center"
            >
              <div className="relative h-[240px] md:h-[360px] rounded-2xl overflow-hidden shadow-lg group">
                <Image
                  src={item.image}
                  alt={`${item.name} — authentic Bengali dish served on Sundarban tours`}
                  fill
                  sizes="(max-width: 768px) 220px, 300px"
                  quality={75}
                  loading="lazy"
                  className="object-cover group-hover:scale-105 transition duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 p-4 md:p-5">
                  <h3 className="text-white text-base md:text-xl font-bold">
                    {item.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

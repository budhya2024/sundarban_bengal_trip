// components/TravelExperience.tsx

import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Pickup & Transfer",
    description:
      "Convenient AC vehicle pickup from Science City, Howrah, or Sealdah with a comfortable drop-off at Godkhali ferry ghat.",
    image: "/assets/pickup.webp",
    alt: "AC vehicle pickup and transfer from Kolkata to Godkhali ferry ghat",
  },
  {
    title: "Comfortable Stay",
    description:
      "Pre-booked cozy resorts and hotels close to nature so you can relax after the day’s adventures.",
    image: "/assets/sonarbanglahotel.webp",
    alt: "Hotel stay",
  },
  {
    title: "Boat Safari & Wildlife",
    description:
      "Explore the mangrove creeks on guided boat safaris and experience Sundarban’s unique estuarine wildlife.",
    image: "/assets/houseboat.webp",
    alt: "Boat safari",
  },
];

export default function TravelExperience() {
  return (
    <section className="py-10 md:py-16 bg-muted">
      <div className="container">
        <div className="space-y-6 text-left">
          <h2 className="font-display text-2xl md:text-3xl  font-bold leading-tight text-foreground max-w-5xl">
            Explore the Beauty of Sundarban with a Premium Travel Experience
          </h2>

          <p className="text-base text-muted-foreground leading-relaxed">
            The true transition into the wild begins the moment you leave the bustling streets of Kolkata. The journey from the city to the Sundarbans is unforgettable—watching towering buildings slowly give way to endless paddy fields, earthen cottages, and quiet village life as you head deep into South 24 Parganas.
          </p>
          <p className="text-base text-muted-foreground leading-relaxed">
            Your journey starts with a comfortable AC vehicle pickup from Kolkata, taking you straight to the mangrove gateway for guided boat safaris, cozy resort stays, and authentic Bengali cuisine—all included in our Sundarban tour package from Kolkata.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border/50 bg-card overflow-hidden shadow-lg"
            >
              <div className="relative h-44 w-full">
                <Image
                  src={item.image}
                  alt={item.alt || item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={75}
                  loading="lazy"
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

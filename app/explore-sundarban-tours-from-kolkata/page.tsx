import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { ExploreKolkataToursContent } from "@/components/explore-sundarban-tours-from-kolkata/ExploreKolkataToursContent";

export const metadata: Metadata = {
  title: "Explore Sundarban Tours with sundarbanbengaltrip from Kolkata",
  description:
    "Book the best Sundarban tours from Kolkata with sundarbanbengaltrip. Enjoy safe boat safaris, expert local guides, custom itineraries, and authentic Bengali food.",
  keywords: [
    "Explore Sundarban Tours with sundarbanbengaltrip from Kolkata",
    "sundarbanbengaltrip holiday packages",
    "Sundarban tour package from Kolkata",
    "trusted tour operator Kolkata",
    "Sundarban boat safari",
    "best Sundarban travel agency",
  ],
  alternates: {
    canonical:
      "https://sundarbanbengaltrip.com/explore-sundarban-tours-from-kolkata",
  },
  openGraph: {
    title: "Explore Sundarban Tours with sundarbanbengaltrip from Kolkata",
    description:
      "Book the best Sundarban tours from Kolkata with sundarbanbengaltrip. Enjoy safe boat safaris, expert local guides, custom itineraries, and authentic Bengali food.",
    url: "https://sundarbanbengaltrip.com/explore-sundarban-tours-from-kolkata",
    siteName: "Sundarban Bengal Trip",
    images: [
      {
        url: "/assets/sundarban-river-boating-with-mangrove-forest-.webp",
        width: 1200,
        height: 630,
        alt: "Explore Sundarban Tours with sundarbanbengaltrip from Kolkata",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore Sundarban Tours with sundarbanbengaltrip from Kolkata",
    description:
      "Book the best Sundarban tours from Kolkata with sundarbanbengaltrip. Enjoy safe boat safaris, expert local guides, custom itineraries, and authentic Bengali food.",
    images: ["/assets/sundarban-river-boating-with-mangrove-forest-.webp"],
  },
};

export default function ExploreSundarbanToursFromKolkataPage() {
  const schemaData = {
    "@context": "https://schema.org/",
    "@type": "TravelAgency",
    "name": "Sundarban Bengal Trip",
    "url": "https://sundarbanbengaltrip.com/",
    "image":
      "https://sundarbanbengaltrip.com/assets/sundarban-river-boating-with-mangrove-forest-.webp",
    "description":
      "Explore Sundarban Tours with sundarbanbengaltrip from Kolkata. Experience safe river safaris, expert local guides, and customized holiday packages.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kolkata",
      "addressRegion": "West Bengal",
      "addressCountry": "IN",
    },
    "priceRange": "₹₹",
  };

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData),
        }}
      />

      <Navbar />

      <main className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
        <PageHeader
          title="Explore Sundarban Tours with sundarbanbengaltrip from Kolkata"
          subtitle="Your Trusted Guide — safe river boat safaris, expert naturalist guides, customized itineraries, and authentic Bengali dining."
          backgroundImage="/assets/sundarban-river-boating-with-mangrove-forest-.webp"
        />

        {/* Different Ways to Experience Sundarban */}
        <section className="py-10 md:py-16 bg-background border-t border-border/40">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center">
              <div className="relative h-64 sm:h-80 lg:h-[340px] w-full rounded-2xl overflow-hidden shadow-md border border-border/40">
                <Image
                  src="/assets/sundarban-mangrove-forest.webp"
                  alt="Explore Sundarban mangrove nature, culture and boat excursions"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  quality={75}
                  loading="lazy"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  Different Ways to Experience Sundarban Through Nature, Culture and Local Exploration
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  As well as organised excursions, nature lovers favour boat trips which enable them to explore the rich mangrove environment and watch the tides. History and culture enthusiasts add visits to nearby communities together with cultural displays and discussions to learn about the distinctive ways of life and skills developed by people in this area. Both photographers and birders favour early morning excursions and select optimal boat positions to optimise their viewings – rather than trying to travel as far as possible. Families tend to favour programmes which provide a good mix of both organised excursions and time at leisure at selected accommodation. People may also opt for either guided or self-organised excursions – the former providing a more organised social experience and the latter offering greater freedom. As mentioned above, whilst programmes can be personalised to control both the speed of travel and aspects of interest, tides, times of day and park rules will define further constraints on all excursions.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ExploreKolkataToursContent />
      </main>

      <Footer />
    </>
  );
}

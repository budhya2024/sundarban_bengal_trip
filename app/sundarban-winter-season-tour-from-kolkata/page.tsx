import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { WinterTourContent } from "@/components/sundarban-winter-season-tour-from-kolkata/WinterTourContent";

export const metadata: Metadata = {
  title:
    "Sundarban Winter Season Tour from Kolkata | Best Winter Safari Packages",
  description:
    "Book your Sundarban Winter Season Tour from Kolkata. Witness Royal Bengal Tigers basking in the sun, spot migratory birds, enjoy campfires, and secure safe boat safaris with Sundarban Bengal Trip.",
  keywords: [
    "Sundarban Winter Season Tour from Kolkata",
    "Sundarban winter trip from Kolkata",
    "Sundarban tour package from Kolkata",
    "sundarbanbengaltrip winter safari",
    "winter wildlife Sundarban",
    "best time to visit Sundarban",
  ],
  alternates: {
    canonical:
      "https://sundarbanbengaltrip.com/sundarban-winter-season-tour-from-kolkata",
  },
  openGraph: {
    title:
      "Sundarban Winter Season Tour from Kolkata | Best Winter Safari Packages",
    description:
      "Book your Sundarban Winter Season Tour from Kolkata. Witness Royal Bengal Tigers basking in the sun, spot migratory birds, enjoy campfires, and secure safe boat safaris with Sundarban Bengal Trip.",
    url: "https://sundarbanbengaltrip.com/sundarban-winter-season-tour-from-kolkata",
    siteName: "Sundarban Bengal Trip",
    images: [
      {
        url: "/assets/sundarban-river-boating-with-mangrove-forest-.webp",
        width: 1200,
        height: 630,
        alt: "Sundarban Winter Season Tour from Kolkata",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sundarban Winter Season Tour from Kolkata | Best Winter Safari Packages",
    description:
      "Book your Sundarban Winter Season Tour from Kolkata. Witness Royal Bengal Tigers basking in the sun, spot migratory birds, enjoy campfires, and secure safe boat safaris with Sundarban Bengal Trip.",
    images: ["/assets/sundarban-river-boating-with-mangrove-forest-.webp"],
  },
};

export default function SundarbanWinterSeasonTourFromKolkataPage() {
  const schemaData = {
    "@context": "https://schema.org/",
    "@type": "TouristTrip",
    "name": "Sundarban Winter Season Tour from Kolkata",
    "description":
      "Experience the best winter wildlife safari in Sundarbans. Spot Royal Bengal Tigers, crocodiles, and migratory birds with warm hospitality and safe transport from Kolkata.",
    "image":
      "https://sundarbanbengaltrip.com/assets/sundarban-river-boating-with-mangrove-forest-.webp",
    "provider": {
      "@type": "TravelAgency",
      "name": "Sundarban Bengal Trip",
      "url": "https://sundarbanbengaltrip.com/",
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": "8500",
      "priceValidUntil": "2027-03-31",
      "availability": "https://schema.org/InStock",
      "url":
        "https://sundarbanbengaltrip.com/sundarban-winter-season-tour-from-kolkata/",
    },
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
          title="Sundarban Winter Season Tour from Kolkata"
          subtitle="Witness the Wild in Cold Breeze — basking Royal Bengal Tigers, sunbathing crocodiles, migratory birds, and cozy winter campfires."
          backgroundImage="/assets/sundarban-river-boating-with-mangrove-forest-.webp"
        />

        {/* Essential Winter Travel Tips */}
        <section className="py-10 md:py-16 bg-background border-t border-border/40">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center">
              <div className="relative h-64 sm:h-80 lg:h-[340px] w-full rounded-2xl overflow-hidden shadow-md border border-border/40">
                <Image
                  src="/assets/sundarban-river-boating-with-mangrove-forest-.webp"
                  alt="Sundarban winter season morning boat safari in mangrove forest"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  quality={75}
                  loading="lazy"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  Essential Winter Travel Tips for a Comfortable Sundarban Boat Safari
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  From December to February there are some lovely sunny days in the Sundarbans. However, both early and late in the day, especially on the water, temperatures can be quite cool. Wearing suitable clothing – for example, a light &lsquo;gorilla&rsquo; jacket, scarf and warm socks – ensures that you remain warm when travelling by boat in the morning and allows easy changes as the day progresses. Occasionally, dense morning mist may slow down both ferries and boats – so maintaining a relaxed approach and allowing extra time will help to avoid any problems. Winter is also an ideal period for both taking photographs and observing wildlife. For those travelling with young people and/or older people, it is advisable to take suitable hats for protection against the cold, basic medicines and thermos flasks to provide hot drinks.
                </p>
              </div>
            </div>
          </div>
        </section>

        <WinterTourContent />
      </main>

      <Footer />
    </>
  );
}

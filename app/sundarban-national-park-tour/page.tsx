import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { NationalParkContent } from "@/components/sundarban-national-park-tour/NationalParkContent";

export const metadata: Metadata = {
  title: "Sundarban National Park Tour – Boat Safaris, Mangroves & Wildlife Experience",
  description:
    "Explore the UNESCO World Heritage Sundarban National Park. Enjoy thrilling boat safaris, Royal Bengal Tiger sightings, mangrove waterways, and watchtowers with Sundarban Bengal Trip.",
  keywords: [
    "Sundarban National Park Tour",
    "Sundarban jungle safari",
    "Sundarban boat safari",
    "Royal Bengal Tiger Sundarban",
    "Sundarban wildlife tour",
    "Sundarban National Park permits",
  ],
  alternates: {
    canonical: "https://sundarbanbengaltrip.com/sundarban-national-park-tour",
  },
  openGraph: {
    title: "Sundarban National Park Tour – Wildlife, Mangrove Forests & Boat Safaris",
    description:
      "Explore the UNESCO World Heritage Sundarban National Park with boat safaris, Royal Bengal Tiger spotting, and dense mangrove channels.",
    url: "https://sundarbanbengaltrip.com/sundarban-national-park-tour",
    siteName: "Sundarban Bengal Trip",
    images: [
      {
        url: "/assets/royel-bengal-tiger.webp",
        width: 1200,
        height: 630,
        alt: "Sundarban National Park Tour",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sundarban National Park Tour – Wildlife, Mangrove Forests & Boat Safaris",
    description:
      "Explore the UNESCO World Heritage Sundarban National Park with boat safaris, Royal Bengal Tiger spotting, and dense mangrove channels.",
    images: ["/assets/royel-bengal-tiger.webp"],
  },
};

export default function SundarbanNationalParkTourPage() {
  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id":
                  "https://sundarbanbengaltrip.com/sundarban-national-park-tour/#webpage",
                "url":
                  "https://sundarbanbengaltrip.com/sundarban-national-park-tour",
                "name": "Sundarban National Park Tour",
                "headline":
                  "Sundarban National Park Tour – Experience Wildlife, Mangrove Forests, Boat Safaris & the Wild Side of Bengal",
                "description":
                  "A comprehensive guide and tour package to the UNESCO World Heritage Sundarban National Park in West Bengal.",
                "inLanguage": "en-IN",
                "isPartOf": {
                  "@id": "https://sundarbanbengaltrip.com/#website",
                },
                "about": {
                  "@id": "https://sundarbanbengaltrip.com/#organization",
                },
                "breadcrumb": {
                  "@id":
                    "https://sundarbanbengaltrip.com/sundarban-national-park-tour/#breadcrumb",
                },
              },
              {
                "@type": "TouristDestination",
                "@id":
                  "https://sundarbanbengaltrip.com/sundarban-national-park-tour/#destination",
                "name": "Sundarban National Park",
                "description":
                  "UNESCO World Heritage Site and tiger reserve in West Bengal famous for tidal mangrove rivers and the Royal Bengal Tiger.",
              },
              {
                "@type": "BreadcrumbList",
                "@id":
                  "https://sundarbanbengaltrip.com/sundarban-national-park-tour/#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://sundarbanbengaltrip.com/",
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Sundarban National Park Tour",
                    "item":
                      "https://sundarbanbengaltrip.com/sundarban-national-park-tour",
                  },
                ],
              },
            ],
          }),
        }}
      />

      <Navbar />

      <main className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
        <PageHeader
          title="Sundarban National Park Tour"
          subtitle="Experience wildlife, mangrove forests, boat safaris & the wild side of Bengal with Sundarban Bengal Trip."
          backgroundImage="/assets/group-tour-sundarban copy.webp"
        />

        {/* Hidden Natural Experiences */}
        <section className="py-10 md:py-16 bg-background border-t border-border/40">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center">
              <div className="relative h-64 sm:h-80 lg:h-[340px] w-full rounded-2xl overflow-hidden shadow-md border border-border/40">
                <Image
                  src="/assets/Sajnekhali-Watch-Tower.webp"
                  alt="Sajnekhali Watch Tower inside Sundarban National Park"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  quality={75}
                  loading="lazy"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  Hidden Natural Experiences and Lesser-Known Attractions to Explore in Sundarban
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Away from more popular areas, the Sundarbans provide opportunities to explore less well known aspects of this remarkable area. Boats weave between different channels and reveal both broad river mouths and more restricted passages where trees send out complex root systems into the water. As the tides ebb, visitors can observe a variety of wildlife including mudskippers and fiddler crabs along rivers and in coastal areas. At certain times of the year, the area becomes a great place to view a wide range of birds – including bright coloured kingfishers and hawks together with various species of waterfowl. Exploring less visited localities provides further opportunities to see distinctive buildings and learn about native skills and community lifestyles. Some watchtowers provide views across open areas including lakes, whilst others look out over forested areas. As mentioned earlier, boats determine which areas are accessible and so recognising your boat&apos;s itinerary will help to establish what areas and views you may come across.
                </p>
              </div>
            </div>
          </div>
        </section>

        <NationalParkContent />
      </main>

      <Footer />
    </>
  );
}

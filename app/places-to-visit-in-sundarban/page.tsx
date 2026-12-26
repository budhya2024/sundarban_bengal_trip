import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { PlacesContent } from "@/components/places-to-visit-in-sundarban/PlacesContent";

export const metadata: Metadata = {
  title: "Places to Visit in Sundarban – Tourist Attractions, Watchtowers & Wildlife Spots",
  description:
    "Explore the best places to visit in Sundarban. Discover Bhagabatpur Crocodile Sanctuary, Netidhopani temple ruins, Dobanki canopy walk, watchtowers, and Sajnekhali Wildlife Sanctuary with Sundarban Bengal Trip.",
  keywords: [
    "Places to Visit in Sundarban",
    "Sundarban Tourist Places",
    "Sundarban Watch Towers",
    "Sajnekhali Wildlife Sanctuary",
    "Dobanki Canopy Walk",
    "Sudhanyakhali Watch Tower",
    "Sundarban Attractions",
  ],
  alternates: {
    canonical: "https://sundarbanbengaltrip.com/places-to-visit-in-sundarban",
  },
  openGraph: {
    title: "Places to Visit in Sundarban – Explore Beautiful Tourist Attractions & Watchtowers",
    description:
      "Discover the best places to visit in Sundarban: mangrove estuaries, Bhagabatpur, Netidhopani, Dobanki canopy walk, and wildlife watchtowers.",
    url: "https://sundarbanbengaltrip.com/places-to-visit-in-sundarban",
    siteName: "Sundarban Bengal Trip",
    images: [
      {
        url: "/assets/sundarban-river-boating-with-mangrove-forest-.webp",
        width: 1200,
        height: 630,
        alt: "Places to Visit in Sundarban",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Places to Visit in Sundarban – Explore Beautiful Tourist Attractions & Watchtowers",
    description:
      "Discover the best places to visit in Sundarban: mangrove estuaries, Bhagabatpur, Netidhopani, Dobanki canopy walk, and wildlife watchtowers.",
    images: ["/assets/sundarban-river-boating-with-mangrove-forest-.webp"],
  },
};

export default function PlacesToVisitPage() {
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
                "@id": "https://sundarbanbengaltrip.com/places-to-visit-in-sundarban/#webpage",
                "url": "https://sundarbanbengaltrip.com/places-to-visit-in-sundarban",
                "name": "Places to Visit in Sundarban",
                "headline":
                  "Places to Visit in Sundarban – Explore the Most Beautiful Tourist Attractions, Watchtowers & Wildlife Spots",
                "description":
                  "Discover the top tourist attractions, watchtowers, and wildlife spots across the Sundarbans mangrove ecosystem.",
                "inLanguage": "en-IN",
                "isPartOf": {
                  "@id": "https://sundarbanbengaltrip.com/#website",
                },
                "about": {
                  "@id": "https://sundarbanbengaltrip.com/#organization",
                },
                "breadcrumb": {
                  "@id":
                    "https://sundarbanbengaltrip.com/places-to-visit-in-sundarban/#breadcrumb",
                },
              },
              {
                "@type": "BreadcrumbList",
                "@id":
                  "https://sundarbanbengaltrip.com/places-to-visit-in-sundarban/#breadcrumb",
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
                    "name": "Places to Visit in Sundarban",
                    "item":
                      "https://sundarbanbengaltrip.com/places-to-visit-in-sundarban",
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
          title="Places to Visit in Sundarban"
          subtitle="Explore the most beautiful tourist attractions, watchtowers, and wildlife spots in the Sundarbans with Sundarban Bengal Trip."
          backgroundImage="/assets/house-boat.webp"
        />

        {/* Hidden Natural Experiences */}
        <section className="py-10 md:py-16 bg-background border-t border-border/40">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center">
              <div className="relative h-64 sm:h-80 lg:h-[340px] w-full rounded-2xl overflow-hidden shadow-md border border-border/40">
                <Image
                  src="/assets/Dobanki-Watch-Tower.webp"
                  alt="Dobanki Watch Tower and hidden natural attractions in Sundarban"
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

        <PlacesContent />
      </main>

      <Footer />
    </>
  );
}

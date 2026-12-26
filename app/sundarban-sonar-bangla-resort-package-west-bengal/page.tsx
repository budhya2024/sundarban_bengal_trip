import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { SonarBanglaResortContent } from "@/components/sundarban-sonar-bangla-resort-package-west-bengal/SonarBanglaResortContent";

export const metadata: Metadata = {
  title: "Sundarban Sonar Bangla Resort Package | Best Luxury Stay",
  description:
    "Book Sundarban Sonar Bangla Resort Package in West Bengal with Sundarban Bengal Trip. Enjoy 5-star comfort, luxury stay, river view rooms & exclusive safari.",
  keywords: [
    "Sundarban Sonar Bangla Resort Package in West Bengal",
    "Sonar Bangla resort booking",
    "Sundarban tour package from Kolkata",
    "sundarbanbengaltrip resort offers",
    "luxury resort in Sundarban",
    "Hotel Sonar Bangla Sundarban",
  ],
  alternates: {
    canonical:
      "https://sundarbanbengaltrip.com/sundarban-sonar-bangla-resort-package-west-bengal",
  },
  openGraph: {
    title: "Sundarban Sonar Bangla Resort Package | Best Luxury Stay",
    description:
      "Book Sundarban Sonar Bangla Resort Package in West Bengal with Sundarban Bengal Trip. Enjoy 5-star comfort, luxury stay, river view rooms & exclusive safari.",
    url: "https://sundarbanbengaltrip.com/sundarban-sonar-bangla-resort-package-west-bengal",
    siteName: "Sundarban Bengal Trip",
    images: [
      {
        url: "/assets/sonarbanglahotel.webp",
        width: 1200,
        height: 630,
        alt: "Sundarban Sonar Bangla Resort Package in West Bengal",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sundarban Sonar Bangla Resort Package | Best Luxury Stay",
    description:
      "Book Sundarban Sonar Bangla Resort Package in West Bengal with Sundarban Bengal Trip. Enjoy 5-star comfort, luxury stay, river view rooms & exclusive safari.",
    images: ["/assets/sonarbanglahotel.webp"],
  },
};

export default function SundarbanSonarBanglaResortPackagePage() {
  const schemaData = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": "Sundarban Sonar Bangla Resort Package in West Bengal",
    "image": "https://sundarbanbengaltrip.com/assets/sonarbanglahotel.webp",
    "description":
      "Experience luxury stay, 5-star comfort, and exclusive boat safari with the Sundarban Sonar Bangla Resort Package in West Bengal by Sundarban Bengal Trip.",
    "brand": {
      "@type": "Brand",
      "name": "Sundarban Bengal Trip",
    },
    "offers": {
      "@type": "AggregateOffer",
      "url":
        "https://sundarbanbengaltrip.com/sundarban-sonar-bangla-resort-package-west-bengal",
      "priceCurrency": "INR",
      "lowPrice": "9999",
      "highPrice": "25000",
      "offerCount": "5",
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "124",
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
          title="Sundarban Sonar Bangla Resort Package in West Bengal"
          subtitle="Your Dream Holiday — 5-star comforts, luxury river view suites, swimming pool, and mangrove safaris with sundarbanbengaltrip."
          backgroundImage="/assets/sonarbanglahotel.webp"
        />

        {/* Things to Know Before Booking Sonar Bangla Resort */}
        <section className="py-10 md:py-16 bg-background border-t border-border/40">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center">
              <div className="relative h-64 sm:h-80 lg:h-[340px] w-full rounded-2xl overflow-hidden shadow-md border border-border/40">
                <Image
                  src="/assets/sonarbanglahotel.webp"
                  alt="Hotel Sonar Bangla Resort in Gosaba Sundarban"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  quality={75}
                  loading="lazy"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  Things to Know Before Booking Your Stay at Sonar Bangla Resort
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  This hotel is situated in the Gosaba area and overlooks the impressive Sundarbans. To ensure that you select the most appropriate accommodation to suit your party, find out which types of rooms (Deluxe, Premium and Suites) are available and ascertain information regarding maximum number of people and any additional bed provision. As mentioned above, a range of facilities are available for guests to enjoy including an open-air pool, garden and both indoor and outdoor game areas. Food may also be ordered from the hotels various restaurants – so establish if your holiday includes full board and/or particular meals. Be aware of both check-in and check-out times – particularly at peak periods when prior booking is required. Lastly, confirm how your holiday will link in with both boat excursions and other activities in order that you optimise your time.
                </p>
              </div>
            </div>
          </div>
        </section>

        <SonarBanglaResortContent />
      </main>

      <Footer />
    </>
  );
}

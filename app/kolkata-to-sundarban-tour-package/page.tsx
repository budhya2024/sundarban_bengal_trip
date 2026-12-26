import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Car, Train, Bus, Users, Plane, MapPin, ArrowRight, Mail, Phone } from "lucide-react";

const highlightItems = [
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
      "Pre-booked cozy resorts or hotels close to nature so you can relax after the day’s adventures.",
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

export const metadata: Metadata = {
  title: "Kolkata to Sundarban Tour Package | Best Sundarban Tour from Kolkata",
  description:
    "Book the best Kolkata to Sundarban Tour Package with comfortable travel, sightseeing, wildlife experiences, boat safari, accommodation, and expert guides. Enjoy a memorable Sundarban trip from Kolkata.",
  keywords: [
    "Kolkata to Sundarban Tour Package",
    "Sundarban Tour from Kolkata",
    "Sundarban Travel Package",
    "Sundarban Boat Safari",
    "Sundarban Wildlife Tour",
    "Sundarban Holiday Package",
    "Sundarban Trip Booking",
    "Sundarban Tourism",
    "Weekend Tour Sundarban",
    "Sundarban Tour Cost",
  ],
  alternates: {
    canonical:
      "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package",
  },
  openGraph: {
    title:
      "Kolkata to Sundarban Tour Package | Best Sundarban Tour from Kolkata",
    description:
      "Book the best Kolkata to Sundarban Tour Package with comfortable travel, sightseeing, wildlife experiences, boat safari, accommodation, and expert guides.",
    url: "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package",
    siteName: "Sundarban Bengal Trip",
    images: [
      {
        url: "/assets/sundarban-tour.webp",
        width: 1200,
        height: 630,
        alt: "Kolkata to Sundarban Tour",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Kolkata to Sundarban Tour Package | Best Sundarban Tour from Kolkata",
    description:
      "Book the best Kolkata to Sundarban Tour Package with comfortable travel, sightseeing, wildlife experiences, boat safari, accommodation, and expert guides.",
    images: ["/assets/sundarban-tour.webp"],
  },
};

export default function Page() {
  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package/#webpage",
                "url": "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package",
                "name": "Kolkata To Sundarban Tour Package",
                "headline": "Best Kolkata To Sundarban Tour Package With Pickup & Boat Safari",
                "description": "Book affordable Kolkata to Sundarban tour packages with transport, meals, boat safari, resort stay and guided jungle exploration.",
                "inLanguage": "en-IN",
                "isPartOf": {
                   "@id": "https://sundarbanbengaltrip.com/#website"
                },
                "about": {
                  "@id": "https://sundarbanbengaltrip.com/#organization"
                },
                "breadcrumb": {
                  "@id": "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package/#breadcrumb"
                }
              },
              {
                "@type": "TravelAgency",
                "@id": "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package/#travelagency",
                "name": "Sundarban Bengal Trip",
                "url": "https://sundarbanbengaltrip.com/",
                "description": "Professional travel agency offering Kolkata to Sundarban tour packages with pickup, sightseeing and boat safari.",
                "telephone": "+91-7586889519",
                "email": "sundarbanbengaltrip@gmail.com",
                "areaServed": {
                  "@type": "City",
                  "name": "Kolkata"
                },
                "sameAs": [
                  "https://www.instagram.com/sundarbanbengaltrip/",
                  "https://www.facebook.com/profile.php?id=61588168291064"
                ]
              },
              {
                "@type": "TouristTrip",
                "@id": "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package/#trip",
                "name": "Kolkata To Sundarban Tour Package",
                "description": "Complete Sundarban travel package from Kolkata including pickup, transport, boat safari, meals and resort stay.",
                "image": [
                  "https://sundarbanbengaltrip.com/assets/og-image.png"
                ],
                "touristType": [
                  "Families",
                  "Couples",
                  "Adventure Travelers",
                  "Weekend Travelers"
                ],
                "itinerary": [
                  "Pickup from Kolkata and transfer to Godkhali",
                  "Boat safari and sightseeing in Sundarban",
                  "Resort stay with meals and cultural program",
                  "Return journey to Kolkata"
                ],
                "provider": {
                  "@id": "https://sundarbanbengaltrip.com/#organization"
                },
                "offers": {
                  "@type": "Offer",
                  "priceCurrency": "INR",
                  "price": "1599",
                  "url": "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package"
                }
              },
              {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "168"
              },
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Anik Sen"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5",
                  "bestRating": "5"
                },
                "reviewBody": "Very comfortable Kolkata to Sundarban journey with excellent boat safari and resort experience."
              },
              {
                "@type": "FAQPage",
                "@id": "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package/#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Is pickup available from Kolkata?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes, pickup services from Kolkata are available for tourists."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How far is Sundarban from Kolkata?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Sundarban is approximately 100 kilometers from Kolkata depending on the route."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What is included in the package?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "The package includes transport, meals, resort stay, sightseeing and boat safari."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package/#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://sundarbanbengaltrip.com/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Kolkata To Sundarban Tour Package",
                    "item": "https://sundarbanbengaltrip.com/kolkata-to-sundarban-tour-package"
                  }
                ]
              },
              {
                "@type": "ImageObject",
                "contentUrl": "https://sundarbanbengaltrip.com/assets/og-image.png",
                "name": "Kolkata To Sundarban Tour",
                "description": "Travel from Kolkata to Sundarban with boat safari and resort stay."
              }
            ]
          })
        }}
      />
      <Navbar />
      <main className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
        <PageHeader
          title="Kolkata to Sundarban Tour Package"
          subtitle="Going to the worlds mangrove forest is very exciting. Our Kolkata to Sundarban Tour Package is made to make your trip easy and fun from the start. We pick you up from Science City, Howrah or Sealdah wherever you want. The Kolkata to Sundarban Tour Package takes care of everything."
          backgroundImage="/assets/house-boat.webp"
        />

        {/* Package Hero Section */}
        <section className="bg-background text-foreground py-6 md:py-12">
          <div className="container">
            <div className="grid gap-6 lg:gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
              <div className="space-y-4 sm:space-y-6 max-w-3xl">
                <h1 className="text-lg md:text-xl xl:text-2xl font-semibold text-foreground">
                  Kolkata to Sundarban Tour Package – Comfortable Journey from
                  Kolkata to the Mangrove Paradise
                </h1>

                <div className="space-y-4 text-base leading-relaxed text-foreground">
                  <p>
                    Going to the world&apos;s mangrove forest is very exciting. Our
                    Kolkata to Sundarban Tour Package is made to make your trip easy
                    and fun from the start. We pick you up from Science City, Howrah
                    or Sealdah wherever you want.
                  </p>
                  <p>
                    The Kolkata to Sundarban Tour Package takes care of everything.
                    The trip from the city to the Godhkhali ferry ghat takes 3
                    hours. You will see the city giving way to the peaceful
                    countryside of Bengal.
                  </p>
                  <p>
                    You can sit back in our comfortable cars and watch the scenery
                    change. The Kolkata to Sundarban Tour Package makes sure you
                    have a great time.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    variant="hero"
                    size="lg"
                    asChild
                    className="w-full sm:w-auto"
                  >
                    <Link
                      href="/packages"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-5 py-3 text-sm font-semibold"
                    >
                      Book Your Kolkata to Sundarban Tour
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden border border-border/50 bg-card shadow-2xl">
                <div className="relative h-full w-full">
                  <Image
                    src="/assets/mangrove.webp"
                    alt="Sundarban mangrove tour"
                    width={900}
                    height={700}
                    className="object-cover h-full"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm uppercase tracking-wider text-secondary">
                    Sundarban River Cruise
                  </div>
                  <p className="mt-2 text-base font-semibold text-foreground">
                    Boat safari, cozy resort stay, and relaxed travel from Kolkata.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Important Travel Arrangements Section */}
        <section className="py-10 md:py-16 bg-background border-t border-border/40">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center">
              <div className="relative h-64 sm:h-80 lg:h-[340px] w-full rounded-2xl overflow-hidden shadow-md border border-border/40">
                <Image
                  src="/assets/pickup.webp"
                  alt="Kolkata to Sundarban pickup and travel arrangements to Godkhali ferry ghat"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  quality={75}
                  loading="lazy"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  Important Travel Arrangements to Check Before Starting Your Sundarban Journey
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Good organisation prior to leaving Kolkata will help you to organise transport to meet your tour operator at a pre-arranged place and time. As you switch from land to sea transport to get to the islands, find out how your land transport is co-ordinated with sea transport (ferry/boat) to avoid unnecessary delays. Carry small, easily-handled bags and have ready your official photographic identification documents – both will be required. If you have children and/or older people travelling with you then bring along any necessary personal medicines, some food and water and sturdy footwear for walking on the shores. Find out too where your party will assemble and how items will be taken on board when you arrive at Godkhali – to help make your switch from land to sea as trouble-free as possible.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Journey Highlights Section */}
        <section className="py-10 md:py-16 bg-muted">
          <div className="container">
            <div className="space-y-6 text-left">
              <h2 className="font-display text-lg md:text-xl xl:text-2xl font-bold leading-tight text-foreground max-w-5xl">
                Kolkata to Sundarban Tour Package with Pickup, Travel, Hotel Stay &amp;
                Boat Safari Experience
              </h2>

              <p className="text-base text-muted-foreground leading-relaxed">
                As part of this comprehensive Kolkata to{" "}
                <Link href="/packages" className="font-bold text-secondary">
                  Sundarban Tour Package
                </Link>
                , your road travel smoothly transitions into a captivating river
                cruise. We want you to feel comfortable so we plan your travel
                for the best times. This way you can see all the sights without
                getting too tired. When you get to where you&apos;re going we
                will take you to your hotel or resort. You will already have a
                room booked. It will be a cozy place to stay near nature. After
                you get to your hotel and get settled it is time for the best
                part of your trip: the boat safari. You will go through the
                dense mangrove creeks on a boat, feel the fresh air, and see how
                beautiful the estuarine ecosystem is. This will make your trip
                very memorable.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {highlightItems.map((it) => (
                <article
                  key={it.title}
                  className="rounded-xl border border-border/50 bg-card overflow-hidden shadow-lg"
                >
                  <div className="relative h-44 w-full">
                    <Image
                      src={it.image}
                      alt={it.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      quality={75}
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-foreground mb-2">
                      {it.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {it.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Transportation Options Section */}
        <section className="py-10 md:py-16 bg-background">
          <div className="container">
            <div className="space-y-6">
              <h2 className="text-lg md:text-xl xl:text-2xl font-semibold text-foreground">
                Transportation Options from Kolkata to Sundarban
              </h2>
              <p className="text-muted-foreground max-w-3xl text-sm md:text-base">
                Getting to Godhkhali Ghat (the gateway to the Sundarbans) from Kolkata can be done in several ways. Choose the transport option that best fits your budget and convenience:
              </p>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition duration-200">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                    <Car className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Private Car / Cab</h3>
                  <p className="text-sm text-muted-foreground">
                    Offers maximum luxury and doorstep pickup straight to Godhkhali Ghat. It is the fastest route but comes with premium pricing.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition duration-200">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                    <Train className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Local Train</h3>
                  <p className="text-sm text-muted-foreground">
                    A highly budget-friendly way. Board a train from Sealdah to Canning, then hire a local auto or shared toto to reach Godhkhali Ghat.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition duration-200">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                    <Bus className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Public Bus</h3>
                  <p className="text-sm text-muted-foreground">
                    Budget-conscious travellers can easily board buses heading towards Basanti or Godhkhali directly from Esplanade or Science City.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition duration-200">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Shared Agency Van</h3>
                  <p className="text-sm text-muted-foreground">
                    Pre-booked AC/Non-AC travel vans organized by the agency. Offers comfortable journeys at highly optimized shared rates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Estimated Travel Time Section */}
        <section className="py-10 md:py-16 bg-muted">
          <div className="container">
            <div className="space-y-6">
              <h2 className="text-lg md:text-xl xl:text-2xl font-semibold text-foreground">
                Estimated Travel Time from Different Parts of Kolkata
              </h2>
              <p className="text-muted-foreground max-w-3xl text-sm md:text-base">
                All land transit routes from Kolkata lead to Godhkhali Ghat (approx. 85–100 km), where your mangrove boat safari begins. Here is the estimated travel time from key hubs:
              </p>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex gap-4 p-5 rounded-xl border border-border/30 bg-card shadow-sm hover:shadow-md transition duration-200">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Kolkata Airport (CCU)</h3>
                    <p className="text-sm text-muted-foreground">
                      <strong>3.5 to 4 Hours</strong><br />
                      Best traveled via the Eastern Metropolitan Bypass and Basanti Highway.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 rounded-xl border border-border/30 bg-card shadow-sm hover:shadow-md transition duration-200">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                    <Train className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Howrah Station</h3>
                    <p className="text-sm text-muted-foreground">
                      <strong>3.5 to 4 Hours</strong><br />
                      Routes navigate through the Maa Flyover and connect to the highway.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 rounded-xl border border-border/30 bg-card shadow-sm hover:shadow-md transition duration-200">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                    <Train className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Sealdah Station</h3>
                    <p className="text-sm text-muted-foreground">
                      <strong>3 to 3.5 Hours</strong> by road, or 1.5 hours by Canning local train + 1 hour road transfer.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 rounded-xl border border-border/30 bg-card shadow-sm hover:shadow-md transition duration-200">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Salt Lake & New Town</h3>
                    <p className="text-sm text-muted-foreground">
                      <strong>3 to 3.5 Hours</strong><br />
                      Enjoys swift direct access via the EM Bypass and Basanti Highway.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Contact Section */}
        <section className="py-8 md:py-16 bg-background text-foreground">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
              <div className="space-y-6">
                <div className="font-display text-lg md:text-xl xl:text-2xl font-bold leading-tight text-foreground">
                  Travel from Kolkata to Sundarban by Train, Car &amp; River Cruise with
                  Local Sightseeing
                </div>

                <div className="space-y-4 leading-relaxed text-muted-foreground">
                  <p>
                    When people travel they like to do things their way. That is why
                    our Kolkata to Sundarban Tour Package gives you choices for
                    getting there. You can take a train to Canning and then take a short ride
                    to get to your destination, or you can take an air-conditioned car
                    straight to the ghat.
                  </p>
                  <p>
                    After you get there you will see a lot of things like villages
                    and watchtowers. You will also get to meet the people who live
                    there and learn about their culture.
                  </p>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="text-base font-medium text-foreground">
                    Looking for the best Kolkata to Sundarban Tour Package? Contact
                    us now
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground flex flex-wrap gap-4 items-center">
                    <a
                      href="tel:+917586889519"
                      className="text-muted-foreground font-semibold"
                    >
                      <Phone className="inline-block w-4 h-4 mr-1 text-primary" />
                      +91 75868 89519
                    </a>

                    <a
                      href="mailto:sundarbanbengaltrip@gmail.com"
                      className="text-muted-foreground font-semibold"
                    >
                      <Mail className="inline-block w-4 h-4 mr-1 text-primary" />
                      sundarbanbengaltrip@gmail.com
                    </a>
                  </p>
                </div>

                <Button variant="hero" size="lg" asChild className="mx-auto">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-[4px] px-6 py-3 text-sm font-semibold"
                  >
                    Contact Us Now
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>

              <div className="overflow-hidden border border-border/50 bg-card shadow-2xl">
                <div className="relative h-auto w-full">
                  <Image
                    src="/assets/sundarbantourphoto.webp"
                    alt="Sundarban tour photo"
                    height={400}
                    width={600}
                    className="object-cover h-auto w-full"
                  />
                </div>
                <div className="bg-background/90 p-4">
                  <p className="text-sm uppercase tracking-wider text-secondary">
                    Sundarban Bengal Trip
                  </p>
                  <p className="mt-2 text-base font-semibold text-foreground">
                    Book today and experience the best of Sundarban wildlife,
                    rivers, and local culture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

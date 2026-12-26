"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  Sparkles,
  Trees,
  Heart,
  Users,
  Award,
  Coins,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Anchor,
  Utensils,
  Car,
  FileText,
  Hotel,
} from "lucide-react";

const services = [
  { title: "Travelling", desc: "Comfortable transport" },
  { title: "Hotels & Resorts", desc: "Premium accommodations" },
  { title: "Sightseeing", desc: "Guided local tours" },
  { title: "Fooding", desc: "Authentic Bengali meals" },
  { title: "Pickup & Drop", desc: "From Kolkata locations" },
  { title: "Boat Safari", desc: "Thrilling river cruises" },
];

const galleryImages = [
  {
    image: "/assets/hose-boat.webp",
    tag: "Luxury River Safari",
    title: "Safe Boat Safari",
    subtitle: "Guided & Comfortable Journey",
    description:
      "Explore Dobanki, Sajnekhali, Sudhanyakhali, and hidden river routes with experienced local guides and premium hospitality.",
  },
  {
    image: "/assets/tiger-photo.webp",
    tag: "Wildlife Adventure",
    title: "Royal Bengal Tiger",
    subtitle: "Witness The King Of Sundarban",
    description:
      "Experience thrilling jungle safaris and spot the majestic Royal Bengal Tiger deep inside the world’s largest mangrove forest.",
  },
];

const SundarbanTourPackageFromKolkata = () => {
  return (
    <main className="min-h-screen bg-white font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />

      <PageHeader
        title="Sundarban Tour Package from Kolkata"
        subtitle="Book a relaxing Sundarban tour package from Kolkata with hotel stay, boat safari, and food included."
        backgroundImage="/assets/sundarban-package-tour-from-kolkata-with-hotel-sonar-bangla.webp"
      />


      <section className="py-8 md:py-14 bg-white">
        <div className="container">
          <div className="grid gap-6 md:gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div>
              <h1 className="text-lg md:text-xl xl:text-2xl font-semibold text-foreground mb-4">
                Sundarban Tour Package from Kolkata – Best Sundarban Package Tour with Hotel, Boat Safari &amp; Food | Sundarban Bengal Trip
              </h1>

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                Are you looking for the most affordable and best Sundarban tour package from Kolkata? Then you had already visited the most professional and right place —{" "}
                <Link href="/" className="text-primary font-bold hover:underline">
                  Sundarban Bengal Trip
                </Link>
                . We will professionally and neatly plan your whole Sundarban trip from Kolkata offering a perfect mix of adventure, nature, wildlife, and other tourist destinations in Sundarban.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                Whether you are planning a Sundarban trip from Kolkata with friends, family, your partner, or a corporate group — we provide complete travel solutions: hotel stays, fooding, and professional guiding. As the most trusted Sundarban tour guide in Kolkata, we always ensure our clients&apos; safety, comfort, and enjoyment as our top priority.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  variant="default"
                  size="default"
                  asChild
                  className="bg-secondary hover:bg-primary text-white font-semibold px-6 rounded-[4px] shadow-sm"
                >
                  <Link href="/packages" className="flex items-center gap-2">
                    <span>Explore Tours</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>

                <a
                  href="tel:+917586889519"
                  className="inline-flex items-center gap-2 text-foreground font-semibold text-sm hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  <span>+91 75868 89519</span>
                </a>
              </div>
            </div>

            <div className="overflow-hidden border border-border shadow-md group rounded-sm">
              <Image
                src="/assets/sundarban-package-tour-from-kolkata-with-hotel-sonar-bangla.webp"
                alt="Sundarban Tour Package from Kolkata"
                width={600}
                height={400}
                className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-700 ease-out"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* How to Choose the Right Sundarban Tour Package Based on Your Travel Needs */}
      <section className="py-10 md:py-16 bg-white border-t border-border/40">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center">
            <div className="relative h-64 sm:h-80 lg:h-[340px] w-full rounded-2xl overflow-hidden shadow-md border border-border/40">
              <Image
                src="/assets/sundarbantourphoto.webp"
                alt="Sundarban tour boat excursion and scenic mangrove experience from Kolkata"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                quality={75}
                loading="lazy"
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                How to Choose the Right Sundarban Tour Package Based on Your Travel Needs
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                For first-time tourists, a well-organised package holiday combining both boat excursions and leisure time provides a good option – avoiding hectic schedules. Both families and older people favour hotels providing good access and assistance, together with a relaxed approach to touring. Couples favour more tranquil accommodation and like to set their own nights out. When considering both group and private boat tours, group options provide good value and opportunities to meet other people – whilst private boats allow for greater privacy and personalised times for exploring. Consider also how far your hotel is from where you will embark on your boat trips as this will help to optimise your day. Prior to making any bookings, check what types of accommodation are provided, meal facilities and tour guides and establish whether one or two nights is suitable to meet your holiday requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-8 md:py-16 overflow-hidden bg-card">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-14 lg:gap-20 items-stretch">
            <div className="w-full relative h-full">
              <div className="relative rounded-2xl overflow-hidden h-full min-h-[300px] md:min-h-[500px] shadow-xl">
                <Image
                  src="/assets/gallery-bird.webp"
                  alt="Sundarban Tour"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={75}
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between h-full">
              <div>
                <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-7 leading-tight">
                  Book Affordable Sundarban Tour Packages from Kolkata for
                  Family, Couples &amp; Groups
                </h2>

                <p className="text-muted-foreground leading-relaxed mb-5">
                  In our well-modified Sundarban tour package from Kolkata,
                  we provide all types of ready-to-have services —
                  Travelling, Hotels, Sightseeing, Fooding, and more.
                  In our Sundarban Bengal Trip Tours &amp; Guide agency you
                  will receive both budget-friendly and luxury resort
                  stays, with flexible tour options for our clients.
                </p>

                <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 md:mb-10">
                  Moreover, you will also receive pickup and drop from
                  any destination in Kolkata, journey fooding support,
                  boat safari or boat-stay options, and many local
                  sightseeing visits too.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {services.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-3 items-start bg-white p-4 rounded-xl border border-border/40 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>

                    <div>
                      <p className="font-bold text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-8 md:py-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-fixed bg-center bg-cover"
          style={{
            backgroundImage: "url('/assets/hose-boat.webp')",
          }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 container">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-white mb-8 leading-tight">
              Complete Sundarban Travel Services Including Resort Stay, Boat
              Safari &amp; Local Guide
            </h3>

            <div className="space-y-6">
              <p className="text-white leading-relaxed">
                In our Sundarban Bengal Trip&apos;s planned Sundarban tour package
                from Kolkata, you will get complete tour management so you can
                enjoy your trip without any extra stress. With our
                well-experienced Local Sundarban Tour Guide and professional
                touring teams, any tourist can easily enjoy the rivers, mangroves,
                trees, sunsets, villages, boat stays, camping, and the wildlife
                nature of Sundarban.
              </p>

              <p className="text-white leading-relaxed">
                In our planned Sundarban trip from Kolkata we not only provide
                regular fooding or touring options — you can also visit unexplored
                areas of Sundarban with local support, specially made Bengali fish
                dishes, cultural programs, and thrilling boat safaris.{" "}
                <strong className="text-white">
                  Get your inner adventurer sparked and connect with us!
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <section className="relative py-10 md:py-16 bg-white overflow-hidden border-t border-border/40">
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground leading-snug mb-4">
              Explore The Untamed Beauty Of{" "}
              <Link
                href="https://en.wikipedia.org/wiki/Sundarbans"
                target="_blank"
                className="text-primary hover:underline"
              >
                Sundarban
              </Link>
            </h2>

            <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto text-sm md:text-base">
              Cruise through the world’s largest mangrove forest, witness exotic
              wildlife, luxury riverside stays, and unforgettable boat safari
              adventures with our premium Sundarban tour packages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-stretch">
            <div className="relative w-full h-[400px] md:h-auto">
              <div className="h-full relative rounded-2xl overflow-hidden border border-border/40 shadow-xl bg-card">
                <Swiper
                  modules={[Autoplay, Pagination]}
                  autoplay={{
                    delay: 3500,
                    disableOnInteraction: false,
                  }}
                  loop={true}
                  className="h-full"
                >
                  {galleryImages.map((item, index) => (
                    <SwiperSlide key={index} className="h-full">
                      <div className="relative h-full">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          quality={75}
                          loading="lazy"
                          className="object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                        <div className="absolute bottom-0 left-0 w-full p-5 sm:p-7 z-10">
                          <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight mb-2">
                            {item.title}
                          </h3>

                          <p className="text-white/80 text-xs sm:text-sm mb-4">
                            {item.subtitle}
                          </p>

                          <div className="rounded-xl border border-white/15 bg-black/40 backdrop-blur-md p-4 shadow-lg">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="w-9 h-9 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                                <ShieldCheck className="w-5 h-5 text-secondary" />
                              </div>

                              <div>
                                <h5 className="text-white font-bold text-sm sm:text-base">
                                  {item.title}
                                </h5>
                                <p className="text-white/60 text-xs">
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>

                            <p className="text-white/75 leading-relaxed text-xs md:text-sm font-normel">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>

            <div className="w-full">
              <div className="h-full bg-white border border-border/60 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Trees className="w-6 h-6 text-primary" />
                    </div>

                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-foreground mb-1.5">
                        Explore Iconic Attractions
                      </h4>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        Visit Sajnekhali Watch Tower, Dobanki Canopy Walk,
                        Sudhanyakhali, Pakhiralay, and stunning mangrove forest
                        landscapes.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-xl bg-secondary/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-6 h-6 text-secondary" />
                    </div>

                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-foreground mb-1.5">
                        Premium Wildlife Experience
                      </h4>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        Witness crocodiles, spotted deer, exotic birds, and the
                        majestic Royal Bengal Tiger while cruising through serene
                        rivers.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="w-full h-px bg-border/60" />

                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-foreground mb-2">
                    Book Your Premium{" "}
                    <span className="text-primary">Sundarban Tour</span>
                  </h4>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                    Luxury stay, Bengali meals, guided safari, transport, and
                    memories.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <a
                      href="tel:+917586889519"
                      className="inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary/90 text-white font-semibold px-5 py-3 rounded-xl shadow-sm transition-all text-sm"
                    >
                      <Phone className="w-4 h-4" />
                      <span>+91 75868 89519</span>
                    </a>

                    <a
                      href="mailto:sundarbanbengaltrip@gmail.com"
                      className="inline-flex items-center justify-center gap-2.5 bg-muted hover:bg-secondary/15 text-foreground hover:text-secondary font-medium px-5 py-3 rounded-xl border border-border/60 transition-colors text-sm"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Contact Us</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Choose section */}
      <section className="py-10 md:py-16 bg-white border-t border-border/40">
        <div className="container">
          <div className="space-y-6">
            <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
              How to Choose the Right Sundarban Package for Your Travel Style
            </h2>
            <p className="text-muted-foreground max-w-3xl text-sm md:text-base">
              The ideal Sundarban package depends heavily on who you travel with. Find the style that perfectly fits your group:
            </p>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <Heart className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Couples &amp; Romantic Getaways</h3>
                <p className="text-sm text-muted-foreground">
                  Enjoy private river cruises, candle-light deck dinners, and cozy luxury resorts designed for memorable moments.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Family Friendly Packages</h3>
                <p className="text-sm text-muted-foreground">
                  Well-paced itineraries with premium secure resorts, low-walking sightseeing points, and comfort for kids and seniors.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Luxury Stays</h3>
                <p className="text-sm text-muted-foreground">
                  Features premium air-conditioned hotel suites, private boat cruises, customizable food, and highly experienced personal guides.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <Coins className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Budget-Friendly Delta Tours</h3>
                <p className="text-sm text-muted-foreground">
                  Shared boat excursions and cozy local eco-cottages offering an authentic experience at optimized shared prices.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Students &amp; Academics</h3>
                <p className="text-sm text-muted-foreground">
                  Educational excursions exploring mangrove biosphere habitats, local delta ecosystems, and historic village cultures.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Corporate Retreats</h3>
                <p className="text-sm text-muted-foreground">
                  Quick weekend team-building packages with group activities, resort conference halls, and optimized travel times.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Things to Confirm section */}
      <section className="py-10 md:py-16 bg-[#faf8f5] border-t border-border/40">
        <div className="container">
          <div className="space-y-6">
            <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
              Things You Should Confirm Before Booking Any Sundarban Tour Package
            </h2>
            <p className="text-muted-foreground max-w-3xl text-sm md:text-base">
              Ensure a seamless delta safari experience by verifying these critical details with your travel operator before booking:
            </p>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex gap-4 p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <Hotel className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Hotel &amp; Resort Security</h3>
                  <p className="text-sm text-muted-foreground">
                    Confirm clean rooms, private bathrooms, running water, electricity power backup, and location convenience.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <Anchor className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Safari Boat Standards</h3>
                  <p className="text-sm text-muted-foreground">
                    Verify the boat holds safety licenses, features life jackets, is spacious, and offers a clean washroom.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Meal Customizations</h3>
                  <p className="text-sm text-muted-foreground">
                    Ensure all daily meals (breakfast, lunch, snacks, dinner) are fully covered and dietary preferences are accommodated.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Pickup &amp; Transit Support</h3>
                  <p className="text-sm text-muted-foreground">
                    Double-check if pick-up is direct from Kolkata hubs (Science City, Howrah) and what vehicle type is assigned.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Forest Permits &amp; Entry</h3>
                  <p className="text-sm text-muted-foreground">
                    Permits, forest check-point fees, guide charges, and entry permissions must be included in the baseline package.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl border border-border/40 bg-white shadow-sm hover:shadow-md transition duration-200">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Refund &amp; Booking Policy</h3>
                  <p className="text-sm text-muted-foreground">
                    Read the guidelines on date modifications, weather cancellation policies, and transparent advance payment models.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default SundarbanTourPackageFromKolkata;

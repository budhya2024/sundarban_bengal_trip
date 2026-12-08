"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeSettingsValues } from "@/schemas/homeSettings.schema";
import { getHomeSettings } from "@/app/actions/home.actions";
import { HeroSection } from "@/components/home/HeroSection";
import { BookingForm } from "@/components/home/BookingForm";
import { TourPackagesSection } from "@/components/home/TourPackagesSection";
import TrustSection from "@/components/home/TrustSection";

const SonarBanglaPackagesSection = dynamic(() =>
  import("@/components/home/SonarBanglaPackagesSection").then(
    (m) => m.SonarBanglaPackagesSection,
  ),
);
const TravelExperience = dynamic(
  () => import("@/components/home/TravelExperience"),
);
const HotelSwiper = dynamic(() => import("@/components/home/HotelSwiper"));
const AboutSection = dynamic(() =>
  import("@/components/home/WhyChooseSection").then((m) => m.AboutSection),
);
const ExploreSundarbanSection = dynamic(() =>
  import("@/components/home/ExploreSundarbanSection").then(
    (m) => m.ExploreSundarbanSection,
  ),
);
const GallerySection = dynamic(() =>
  import("@/components/home/GallerySection").then((m) => m.GallerySection),
);
const HotelMenu = dynamic(() => import("@/components/home/HotelMenu"));
const TestimonialsSection = dynamic(() =>
  import("@/components/home/TestimonialsSection").then(
    (m) => m.TestimonialsSection,
  ),
);
const FAQSection = dynamic(() =>
  import("@/components/home/FAQSection").then((m) => m.FAQSection),
);
const BlogSection = dynamic(() =>
  import("@/components/home/BlogSection").then((m) => m.BlogSection),
);
const CTASection = dynamic(() =>
  import("@/components/home/CTASection").then((m) => m.CTASection),
);

const Index = () => {
  const [homeSetting, setHomeSetting] = useState<HomeSettingsValues | null>(
    null,
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHomeSettings = async () => {
      setLoading(true);
      const { success, data } = await getHomeSettings();
      if (success && data) {
        setHomeSetting(data);
      }
      setLoading(false);
    };
    fetchHomeSettings();
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      {/* <DurgaPujaHeroSlider /> */}
      <TrustSection />
      <BookingForm />
      <TourPackagesSection />
      <SonarBanglaPackagesSection />
      <TravelExperience />
      <HotelSwiper />
      <AboutSection />
      <ExploreSundarbanSection />
      <GallerySection />
      <HotelMenu />
      <TestimonialsSection
        data={homeSetting?.testimonials || []}
        loading={loading}
      />
      <FAQSection data={homeSetting?.faqs || []} loading={loading} />
      <BlogSection />
      {/* <ContactSection /> */}
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;

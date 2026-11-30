import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import TrustSection from "@/components/home/TrustSection";
import { BookingForm } from "@/components/home/BookingForm";
import { Footer } from "@/components/Footer";
import { getHomeSettings } from "@/app/actions/home.actions";
import { getPackageKeys, getPackages } from "@/app/actions/package.actions";
import { getAllGalleryItems } from "@/app/actions/gallery.actions";
import { getLimitedBlogs } from "@/app/actions/blogs.actions";
import type { PackageListValue } from "@/components/home/TourPackagesSection";
import type { BlogCardItem } from "@/components/home/BlogSection";

const TourPackagesSection = dynamic(() =>
  import("@/components/home/TourPackagesSection").then(
    (m) => m.TourPackagesSection
  )
);
const SonarBanglaPackagesSection = dynamic(() =>
  import("@/components/home/SonarBanglaPackagesSection").then(
    (m) => m.SonarBanglaPackagesSection
  )
);
const TravelExperience = dynamic(
  () => import("@/components/home/TravelExperience")
);
const HotelSwiper = dynamic(() => import("@/components/home/HotelSwiper"));
const AboutSection = dynamic(() =>
  import("@/components/home/WhyChooseSection").then((m) => m.AboutSection)
);
const ExploreSundarbanSection = dynamic(() =>
  import("@/components/home/ExploreSundarbanSection").then(
    (m) => m.ExploreSundarbanSection
  )
);
const GallerySection = dynamic(() =>
  import("@/components/home/GallerySection").then((m) => m.GallerySection)
);
const HotelMenu = dynamic(() => import("@/components/home/HotelMenu"));
const TestimonialsSection = dynamic(() =>
  import("@/components/home/TestimonialsSection").then(
    (m) => m.TestimonialsSection
  )
);
const FAQSection = dynamic(() =>
  import("@/components/home/FAQSection").then((m) => m.FAQSection)
);
const BlogSection = dynamic(() =>
  import("@/components/home/BlogSection").then((m) => m.BlogSection)
);
const CTASection = dynamic(() =>
  import("@/components/home/CTASection").then((m) => m.CTASection)
);

export const revalidate = 300;

const pickPackageCardFields = (pkg: any): PackageListValue => ({
  id: pkg.id,
  key: pkg.key,
  packageName: pkg.packageName,
  packageImage: pkg.packageImage,
  rating: pkg.rating,
  price: pkg.price,
  originalPrice: pkg.originalPrice,
  isPopular: pkg.isPopular,
  isSonarBangla: pkg.isSonarBangla,
});

const stripHtmlExcerpt = (html?: string | null) =>
  (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);

export default async function Index() {
  const [homeSettingRes, packageKeysRes, packagesRes, galleryRes, blogsRes] =
    await Promise.all([
      getHomeSettings(),
      getPackageKeys(),
      getPackages(),
      getAllGalleryItems(5),
      getLimitedBlogs(5),
    ]);

  const homeSetting = homeSettingRes.success ? homeSettingRes.data : null;
  const packageKeys = packageKeysRes.success ? packageKeysRes.data : undefined;
  const allPackages = packagesRes.success ? packagesRes.data : undefined;
  const regularPackages = allPackages
    ?.filter((pkg) => !pkg.isSonarBangla)
    .map(pickPackageCardFields);
  const sonarPackages = allPackages
    ?.filter((pkg) => pkg.isSonarBangla === true)
    .map(pickPackageCardFields);
  const galleryItems = galleryRes.success ? galleryRes.data : undefined;
  const blogs: BlogCardItem[] | undefined =
    blogsRes.success && blogsRes.data
      ? blogsRes.data.map((b) => ({
          id: b.id,
          slug: b.slug,
          title: b.title,
          image: b.image,
          createdAt: b.createdAt,
          excerpt: stripHtmlExcerpt(b.content || b.description),
        }))
      : undefined;

  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <BookingForm initialPackages={packageKeys} />
      <TourPackagesSection initialPackages={regularPackages} />
      <SonarBanglaPackagesSection initialPackages={sonarPackages} />
      <TravelExperience />
      <HotelSwiper />
      <AboutSection />
      <ExploreSundarbanSection />
      <GallerySection initialImages={galleryItems} />
      <HotelMenu />
      <TestimonialsSection
        data={homeSetting?.testimonials || []}
        loading={false}
      />
      <FAQSection data={homeSetting?.faqs || []} loading={false} />
      <BlogSection initialBlogs={blogs} />
      <CTASection />
      <Footer />
    </main>
  );
}

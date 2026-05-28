import { BookingFlow } from "@/components/landing/BookingFlow";
import { BrandPromiseSection } from "@/components/landing/BrandPromiseSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { GallerySection } from "@/components/landing/GallerySection";
import { HeroSection } from "@/components/landing/HeroSection";
import { faqs } from "@/components/landing/data";
import { LocalSEOSection } from "@/components/landing/LocalSEOSection";
import { Navbar } from "@/components/landing/Navbar";
import { PackageSection } from "@/components/landing/PackageSection";
import { RouteSection } from "@/components/landing/RouteSection";
import { Testimonials } from "@/components/landing/Testimonials";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Trekking Sentul",
    areaServed: "Sentul, Bogor, Jawa Barat",
    description:
      "Layanan guided trekking trip di area Sentul untuk pemula, keluarga, private trip, dan corporate gathering.",
    telephone: "+62-858-1407-3172",
    url: "https://trekkingsentul.example.com",
    sameAs: ["https://instagram.com/leuwihejo_treking_sentul"],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Guided Trekking Trip",
    name: "Paket Trekking Sentul",
    areaServed: "Sentul, Bogor, Jawa Barat",
    provider: {
      "@type": "LocalBusiness",
      name: "Trekking Sentul",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <BrandPromiseSection />
        <PackageSection />
        <RouteSection />
        <LocalSEOSection />
        <GallerySection />
        <WhyChooseUs />
        <BookingFlow />
        <Testimonials />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

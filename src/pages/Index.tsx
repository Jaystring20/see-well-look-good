import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import {
  HeroSection,
  TrustBadges,
  ServicesOverview,
  WhyChooseSoteria,
  BranchPreview,
  PartnershipBanner,
} from "@/components/home";
import { useSEO } from "@/hooks/useSEO";
import { JsonLd } from "@/components/seo";

const Index = () => {
  useSEO({
    title: "Soteria Eye Clinic – Comprehensive Eye Care in Nigeria",
    description: "Your Vision, Our Mission. Comprehensive eye exams, glaucoma screening, pediatric eye care, and specialist consultations across Nigeria.",
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "MedicalOrganization",
        name: "Soteria Eye Clinic",
        url: "https://soteriaeyeclinic.lovable.app",
        logo: "https://soteriaeyeclinic.lovable.app/lovable-uploads/c6bc733f-cada-4635-b01a-c1aa00c8ba32.png",
        description: "Comprehensive clinical eye care services across Nigeria.",
        medicalSpecialty: "Ophthalmology",
        contactPoint: { "@type": "ContactPoint", telephone: "08063363506", contactType: "customer service" },
      }} />
      
      {/* Spacer for fixed navigation */}
      <div className="h-16 lg:h-[104px]" />

      {/* Hero Section */}
      <HeroSection />

      {/* Services Overview */}
      <ServicesOverview />

      {/* Why Choose Soteria */}
      <WhyChooseSoteria />

      {/* Branch Locations */}
      <BranchPreview />

      {/* Partnership with M&H Eyewear */}
      <PartnershipBanner />

      {/* Trust Badges */}
      <TrustBadges />

      <Footer />
    </div>
  );
};

export default Index;

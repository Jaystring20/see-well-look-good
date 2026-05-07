import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import {
  HeroSection,
  TrustBadges,
  ServicesOverview,
  WhyChooseSoteria,
  CommitmentToExcellence,
  BranchPreview,
  PartnershipBanner,
  TestimonialsSection,
  TeamGallery,
  ProjectsGallery,
  BlogPreview,
  FinalCTA,
} from "@/components/home";
import { useSEO } from "@/hooks/useSEO";
import { JsonLd } from "@/components/seo";

const Index = () => {
  useSEO({
    title: "Soteria Eye Clinic – Your Total Eye Care Our Responsibility",
    description: "Comprehensive eye care across Nigeria. Doctor consultations, computerized eye tests, glaucoma screening, and specialist treatments. 15+ years of excellence.",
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
        description: "Your Total Eye Care Our Responsibility. Comprehensive clinical eye care services across Nigeria.",
        medicalSpecialty: "Ophthalmology",
        contactPoint: { "@type": "ContactPoint", telephone: "08063363506", contactType: "customer service" },
      }} />
      
      {/* Spacer for fixed navigation */}
      <div className="h-16 lg:h-[104px]" />

      <HeroSection />
      <ServicesOverview />
      <WhyChooseSoteria />
      <CommitmentToExcellence />
      <TeamGallery />
      <ProjectsGallery />
      <TestimonialsSection />
      <BlogPreview />
      <BranchPreview />
      <PartnershipBanner />
      <TrustBadges />
      <FinalCTA />

      <Footer />
    </div>
  );
};

export default Index;

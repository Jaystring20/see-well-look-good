import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CalendarCheck, Check } from "@phosphor-icons/react";
import { useSEO } from "@/hooks/useSEO";

const services = [
  {
    title: "Doctor Consultations",
    tagline: "One-on-One Expert Eye Assessments",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/03/services-1-1.jpg",
    intro:
      "Our doctor consultations are the foundation of our eye care services. During your consultation, a licensed ophthalmologist or optometrist will take time to understand your eye health.",
    items: [
      "Listen to your eye-related concerns and symptoms",
      "Examine your eyes for signs of glaucoma, cataracts, astigmatism, dry eyes, and more",
      "Review your vision history and lifestyle",
      "Recommend diagnostic tests if needed",
    ],
    closing:
      "We believe in personalized, thorough eye exams — not rushed assessments. Whether you're coming in for blurry vision, frequent headaches, or a routine check-up, our specialists are here to help you see clearly and comfortably.",
  },
  {
    title: "Outpatient Eye Treatments",
    tagline: "Non-Surgical Eye Care for Faster Recovery",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/03/services-2-1.jpg",
    intro:
      "Our outpatient services are designed for patients who need medical care for eye conditions but do not require an overnight stay.",
    items: [
      "Eye infection treatments (conjunctivitis, styes, keratitis)",
      "Allergic eye condition management",
      "Dry eye therapy",
      "Foreign body removal",
      "Inflammation and redness treatment",
      "Minor procedures (e.g. eyelid cyst drainage)",
    ],
    closing: "Efficient diagnosis, timely treatment, and ongoing care — patients return home the same day.",
  },
  {
    title: "Community Eye Health Outreach",
    tagline: "Making Eye Care Accessible to Everyone",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/03/services-3-1.jpg",
    intro:
      "Everyone deserves the gift of sight, regardless of location or income. Our Community Outreach Program delivers professional eye care services to underserved and remote areas.",
    items: [
      "Free or subsidized eye screenings",
      "Educational seminars on eye health and disease prevention",
      "Glasses donations and affordable prescriptions",
      "Mobile eye testing and basic treatment services",
    ],
    closing:
      "Through outreach, we aim to reduce preventable blindness and build awareness around the importance of regular eye care.",
  },
  {
    title: "Computerized Eye Examinations",
    tagline: "Accurate & Efficient Vision Testing",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/03/services-4-1.jpg",
    intro:
      "We use state-of-the-art equipment to provide computerized eye testing that delivers accurate results within minutes — far more precise than manual methods.",
    items: [
      "Refractive errors (short-sightedness, long-sightedness, astigmatism)",
      "Intraocular pressure (early glaucoma detection)",
      "Retinal conditions and optic nerve damage",
      "Vision clarity and focusing problems",
    ],
    closing:
      "Our digital testing methods ensure early diagnosis, which can prevent complications and help maintain lifelong eye health.",
  },
  {
    title: "Prescription Glasses & Spectacles",
    tagline: "Customized Eyewear for Clarity, Comfort, and Style",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/03/services-5-1.jpg",
    intro:
      "We offer a wide selection of prescription glasses and designer frames for adults and children. After your eye exam, we'll help you choose the best lenses for your lifestyle.",
    items: [
      "Single vision lenses",
      "Bifocal or multifocal lenses",
      "Anti-glare and blue light filter coatings",
      "Lightweight, durable frames for comfort",
    ],
    closing: "We make sure your glasses fit perfectly, look great, and enhance your vision.",
  },
  {
    title: "Contact Lenses",
    tagline: "Convenient, Invisible Vision Correction",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/03/services-6-1.jpg",
    intro:
      "For patients who prefer not to wear glasses, we provide expert contact lens fittings and prescriptions.",
    items: [
      "Daily, weekly, or monthly disposables",
      "Toric lenses for astigmatism",
      "Multifocal contact lenses",
      "Coloured contact lenses (for fashion and prescription)",
    ],
    closing:
      "Our specialists will guide you through proper lens care, hygiene, and usage to ensure safe and comfortable wear.",
  },
];

const EyeCare = () => {
  useSEO({
    title: "Eye Care Services – Comprehensive Eye Exams | Soteria Eye Clinic",
    description:
      "Doctor consultations, outpatient eye treatments, computerized eye exams, glasses, contact lenses and community outreach across Nigeria.",
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="h-16 lg:h-[104px]" />

      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary font-medium uppercase tracking-widest text-sm mb-3">Our Services</p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
            Comprehensive Eye Care Tailored to You
          </h1>
          <p className="text-muted-foreground text-lg">
            We combine modern technology with years of clinical experience to deliver results that matter — from routine eye tests to specialised treatment, all under one roof.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:[&>:first-child]:order-2" : ""}`}
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-muted">
                <img src={s.image} alt={s.title} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-primary font-medium uppercase tracking-wider text-xs mb-2">{s.tagline}</p>
                <h2 className="text-2xl sm:text-3xl font-display font-semibold text-foreground mb-4">{s.title}</h2>
                <p className="text-muted-foreground mb-4">{s.intro}</p>
                <ul className="space-y-2 mb-4">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                      <Check weight="bold" className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground text-sm italic">{s.closing}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 feature-navy text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-6xl font-display font-bold text-primary mb-2">15+</p>
          <p className="text-white/70 uppercase tracking-widest text-sm mb-6">Years of Experience</p>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white mb-4">
            Empowering You to See Life Clearly
          </h2>
          <p className="text-white/70 mb-8">
            With state-of-the-art equipment and a team of experienced optometrists, we provide compassionate, patient-centered care that prioritises your eye health and long-term well-being.
          </p>
          <Button size="lg" asChild>
            <Link to="/booking" className="inline-flex items-center gap-2">
              <CalendarCheck weight="fill" className="h-5 w-5" /> Book a Consultation
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EyeCare;

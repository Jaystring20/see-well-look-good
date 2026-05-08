import { useSEO } from "@/hooks/useSEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Award, Users, Sparkles, Eye, Target, ShieldCheck, Stethoscope } from "lucide-react";
import mhLogo from "@/assets/mh-logo.png";

const CLINIC_PHOTO = "https://soteriaeyeclinic.com/wp-content/uploads/2025/06/IMG_55041-1-scaled.jpg";
const ABOUT_PHOTO = "https://soteriaeyeclinic.com/wp-content/uploads/2025/06/about-us-768x1154-1.jpg";

const About = () => {
  useSEO({
    title: "About Soteria Eye Clinic – Clearer Vision, Brighter Futures",
    description: "At Soteria Eye Clinic, we are your lifelong partners in protecting and enhancing your vision. 15+ years of excellence across Nigeria.",
  });

  const values = [
    { icon: ShieldCheck, title: "Experienced & Certified", description: "Board-certified eye specialists with years of clinical expertise" },
    { icon: Stethoscope, title: "Modern Diagnostics", description: "State-of-the-art diagnostic equipment for accurate results" },
    { icon: Heart, title: "Patient-Centered", description: "Warm, compassionate environment focused on your comfort" },
    { icon: Award, title: "Transparent & Ethical", description: "Transparent pricing with no hidden fees — quality care for all" },
  ];

  const stats = [
    { number: "15+", label: "Years of Excellence" },
    { number: "3K+", label: "Satisfied Patients" },
    { number: "75", label: "Team Members" },
    { number: "3", label: "Locations (Lagos, Delta, Uyo)" },
  ];

  const services = [
    "Doctor Consultations",
    "Outpatient Eye Treatments",
    "Community Eye Health Outreach",
    "Computerized Eye Examinations",
    "Prescription Glasses & Spectacles",
    "Contact Lenses",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
              Clearer Vision, Brighter Futures
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              At Soteria Eye Clinic, we are more than just an eye care center — we are your lifelong partners in protecting and enhancing your vision.
            </p>
          </div>

          {/* Story Section with Real Image */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={CLINIC_PHOTO}
                alt="Soteria Eye Clinic team"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-display font-bold text-foreground">
                Our Story
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded by experienced ophthalmologists and optometrists, Soteria Eye Clinic has grown into one 
                of Nigeria's most trusted eye care providers. With over 15 years of clinical experience, we 
                combine advanced diagnostic technology with compassionate, patient-first care.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team of 75 dedicated professionals across 3 cities is committed to making quality eye care 
                accessible to every Nigerian. From routine eye exams to complex treatments, we deliver vision 
                care with heart and precision with purpose.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all">
                <CardContent className="p-6 space-y-2">
                  <p className="text-4xl font-display font-bold text-primary">{stat.number}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="gradient-subtle border-2 border-primary/20">
              <CardContent className="p-8 space-y-4">
                <Target className="h-8 w-8 text-primary" />
                <h2 className="text-2xl font-display font-bold text-foreground">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To provide affordable, accessible, and reliable eye care services using cutting-edge technology 
                  and a patient-first approach. We believe every Nigerian deserves clear, healthy vision.
                </p>
              </CardContent>
            </Card>
            <Card className="gradient-subtle border-2 border-primary/20">
              <CardContent className="p-8 space-y-4">
                <Eye className="h-8 w-8 text-primary" />
                <h2 className="text-2xl font-display font-bold text-foreground">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To be Nigeria's most trusted eye clinic, delivering vision care with heart and precision with 
                  purpose. We aim to set the standard for ophthalmic and optometric care across West Africa.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Services */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">What We Offer</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <Card key={service} className="hover:shadow-md transition-all">
                  <CardContent className="p-5 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    <p className="font-medium text-foreground">{service}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">Why Choose Soteria</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">A proven track record of clinical excellence</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-all">
                    <CardContent className="p-6 space-y-3">
                      <div className="inline-flex p-3 rounded-full bg-secondary">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Leadership */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">Leadership</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <Card className="overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_8921-Copy-scaled.jpg"
                    alt="Dr Mac-Asore"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4 text-center">
                  <p className="font-display font-bold text-foreground">Dr. Mac-Asore</p>
                  <p className="text-sm text-muted-foreground">Medical Director</p>
                </CardContent>
              </Card>
              <Card className="overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="https://soteriaeyeclinic.com/wp-content/uploads/2025/08/PHOTO-2025-08-27-17-31-17.jpg"
                    alt="Mrs Harriet Mac-Asore"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4 text-center">
                  <p className="font-display font-bold text-foreground">Mrs. Harriet Mac-Asore</p>
                  <p className="text-sm text-muted-foreground">CEO</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Partnership Section — M&H Eyewear */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
                Our Eyewear Partner
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Premium designer frames through our strategic partnership with M&H Eyewear
              </p>
            </div>
            <Card className="overflow-hidden border border-accent/20">
              <CardContent className="p-8 sm:p-10">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-24 h-24 rounded-2xl bg-secondary flex items-center justify-center p-3 shrink-0">
                    <img src={mhLogo} alt="M&H Eyewear" className="w-full h-full object-contain" />
                  </div>
                  <div className="text-center sm:text-left space-y-2">
                    <h3 className="text-xl font-display font-bold text-foreground">M&H Eyewear</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      M&H Eyewear is our premium eyewear partner, offering a curated collection of designer frames 
                      and fashion eyewear. Get your prescription from Soteria, then find your perfect frames through 
                      M&H's innovative virtual try-on technology and expert fitting services.
                    </p>
                    <a href="https://mandheyewear.com" target="_blank" rel="noopener noreferrer" className="inline-block text-accent text-sm font-medium hover:underline">
                      Visit M&H Eyewear →
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
import { useSEO } from "@/hooks/useSEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Award, Users, Sparkles, Eye, Glasses } from "lucide-react";
import mhLogo from "@/assets/mh-logo.png";

const About = () => {
  useSEO({
    title: "About Soteria Eye Clinic – Our Story",
    description: "Learn about Soteria Eye Clinic's mission to deliver accessible, comprehensive clinical eye care across Nigeria. 15+ years of excellence.",
  });

  const values = [
    { icon: Heart, title: "Patient-First Care", description: "Your vision and comfort are our top priorities in everything we do" },
    { icon: Award, title: "Clinical Excellence", description: "Board-certified specialists and premium quality in every service" },
    { icon: Sparkles, title: "Innovation", description: "Leveraging cutting-edge diagnostic technology for better outcomes" },
    { icon: Users, title: "Community", description: "Building lasting relationships with the families we serve" },
  ];

  const stats = [
    { number: "50K+", label: "Patients Served" },
    { number: "15+", label: "Years of Excellence" },
    { number: "12", label: "Board-Certified Specialists" },
    { number: "5+", label: "Locations Nationwide" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
              About Soteria Eye Clinic
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dedicated to providing accessible, comprehensive clinical eye care across Nigeria
            </p>
          </div>

          {/* Story Section */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className="overflow-hidden">
              <CardContent className="p-8 space-y-4">
                <div className="inline-flex p-3 rounded-full bg-primary/10">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-bold text-foreground">
                  Our Clinical Mission
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Founded with a vision to make quality eye care accessible to all Nigerians, Soteria Eye Clinic 
                  has grown into one of the country's most trusted ophthalmic and optometric care providers. 
                  Our team of board-certified specialists is dedicated to protecting and enhancing your vision.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  With over 15 years of experience, we combine advanced diagnostic technology with compassionate, 
                  patient-first care. From routine eye exams to complex treatments, we're here to ensure your 
                  eyes remain healthy for life.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="p-8 space-y-4">
                <div className="inline-flex p-3 rounded-full bg-primary/10">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-bold text-foreground">
                  Comprehensive Eye Care
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We offer a full spectrum of clinical eye care services including comprehensive eye examinations, 
                  glaucoma screening, diabetic eye screening, pediatric eye care, contact lens fitting, and 
                  specialist consultations for complex conditions.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our state-of-the-art diagnostic equipment ensures accurate results, while our experienced 
                  specialists provide personalized treatment plans tailored to each patient's unique needs.
                </p>
              </CardContent>
            </Card>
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

          {/* Values */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">Our Core Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">The principles that guide everything we do</p>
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
                    <a href="https://mheyewear.com" target="_blank" rel="noopener noreferrer" className="inline-block text-accent text-sm font-medium hover:underline">
                      Visit M&H Eyewear →
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mission Statement */}
          <Card className="gradient-subtle border-2 border-primary/20">
            <CardContent className="p-8 sm:p-12">
              <div className="max-w-3xl mx-auto text-center space-y-6">
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To provide accessible, comprehensive clinical eye care that empowers every Nigerian to see 
                  clearly and live fully. We combine advanced diagnostic technology with compassionate care 
                  to protect and enhance the vision of the communities we serve.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;

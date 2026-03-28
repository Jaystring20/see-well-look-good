import { useSEO } from "@/hooks/useSEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Handshake, Eye, Glasses, Shield, Heart, Hospital } from "lucide-react";
import mhLogo from "@/assets/mh-logo.png";

const Partners = () => {
  useSEO({
    title: "Our Partners – Soteria Eye Clinic",
    description: "Soteria Eye Clinic partners with M&H Eyewear and 35+ leading HMO providers to deliver comprehensive eye care across Nigeria.",
  });

  const hmoPartners = [
    "Mediplan", "Capitol Hill", "Redcare", "Swift Health", "Century Medic Aid",
    "Nonsuch", "First Guaranty", "UNIC Insurance", "AXA Mansard", "Leadway Assurance",
    "Anchor", "Hygeia", "Reliance", "Novo Health Africa", "Avon",
    "Wellness Healthcare", "Serene Healthcare", "Twins Medium Clinic", "Nem Health", "Pro Health",
    "HEALTH-ASSUR", "NNPC", "Metro Health", "Clearline", "Regenix",
    "Rothauge", "VenusMedicare", "United Healthcare", "Sterling Health", "Springtide",
    "Life Action Plus", "Oceanic", "Hallmark", "DOT HMO", "HCI Healthcare",
    "Hyssop Health", "Gorah", "Greenfield", "Fountain", "Roding",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              <Handshake className="h-3.5 w-3.5 mr-1.5" />
              Our Partners
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
              Partners & Affiliations
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Together with our partners, we deliver world-class eye care across Nigeria
            </p>
          </div>

          {/* Strategic Partner — M&H Eyewear */}
          <section className="mb-20">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold text-foreground mb-2">
                Premium Eyewear Partner
              </h2>
              <p className="text-muted-foreground">
                Designer frames and fashion eyewear through our strategic partnership
              </p>
            </div>

            <Card className="overflow-hidden border-2 border-accent/20 bg-gradient-to-br from-secondary/50 to-background">
              <CardContent className="p-8 sm:p-12">
                <div className="grid md:grid-cols-[200px_1fr] gap-8 items-center">
                  <div className="flex justify-center">
                    <div className="w-40 h-40 rounded-2xl bg-white shadow-lg flex items-center justify-center p-4">
                      <img src={mhLogo} alt="M&H Eyewear" className="w-full h-full object-contain" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                        M&H Eyewear
                      </h3>
                      <Badge className="bg-accent text-accent-foreground">
                        Strategic Partner
                      </Badge>
                    </div>

                    <p className="text-muted-foreground leading-relaxed text-lg">
                      M&H Eyewear is our premium eyewear partner, offering a curated collection of 
                      designer frames and fashion eyewear. With AI-powered virtual try-on technology 
                      and expert fitting services, M&H helps our patients find the perfect frames 
                      after their Soteria eye exam.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-4 pt-2">
                      <div className="flex items-start gap-2">
                        <Glasses className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                        <div>
                          <p className="font-medium text-foreground text-sm">Designer Frames</p>
                          <p className="text-xs text-muted-foreground">Premium collection</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Eye className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                        <div>
                          <p className="font-medium text-foreground text-sm">Virtual Try-On</p>
                          <p className="text-xs text-muted-foreground">AI-powered</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Shield className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                        <div>
                          <p className="font-medium text-foreground text-sm">Quality Guarantee</p>
                          <p className="text-xs text-muted-foreground">Premium materials</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button variant="outline" asChild className="border-accent text-accent hover:bg-accent/10">
                        <a href="https://mheyewear.com" target="_blank" rel="noopener noreferrer">
                          Visit M&H Eyewear →
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* HMO Partners */}
          <section className="mb-20">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold text-foreground mb-2">HMO Partners</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We accept plans from 35+ leading health maintenance organisations, making quality eye care accessible to all
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {hmoPartners.map((partner) => (
                <Card key={partner} className="hover:shadow-md transition-all hover:border-primary/20">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                      <Hospital className="h-4 w-4 text-primary" />
                    </div>
                    <p className="font-medium text-foreground text-xs sm:text-sm leading-tight">{partner}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-sm text-muted-foreground">
                Don't see your HMO listed?{" "}
                <a href="/contact" className="text-primary underline hover:no-underline">Contact us</a>{" "}
                to check eligibility.
              </p>
            </div>
          </section>

          {/* Partnership CTA */}
          <Card className="gradient-subtle border-2 border-primary/20">
            <CardContent className="p-8 sm:p-12 text-center space-y-4">
              <Heart className="h-10 w-10 text-primary mx-auto" />
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                Become a Partner
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Interested in partnering with Soteria Eye Clinic? We're always looking to expand our 
                network to bring quality eye care to more people.
              </p>
              <Button asChild>
                <a href="/contact">Get in Touch</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Partners;
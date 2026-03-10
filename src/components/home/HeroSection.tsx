import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Eye, 
  Calendar,
  ArrowRight, 
  ShieldCheck, 
  MapPin,
  Clock
} from "@phosphor-icons/react";
import heroEyeCare from "@/assets/hero-eye-care.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Animated background orbs */}
      <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float-slow" />
      <div className="absolute bottom-20 left-1/4 w-64 h-64 rounded-full bg-accent/5 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center py-20 lg:py-28">
          {/* Content */}
          <div className="space-y-10 order-2 lg:order-1">
            {/* Tagline badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-primary/5 border-primary/10 text-primary text-sm font-medium animate-slide-up-spring">
              <Eye weight="duotone" className="h-4 w-4" />
              Soteria Eye Clinic
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-semibold text-foreground leading-[1.1] tracking-tight animate-slide-up-spring" style={{ animationDelay: '0.1s' }}>
                Your Vision,{" "}
                <span className="relative inline-block text-primary">
                  Our Mission
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/30" viewBox="0 0 200 12" preserveAspectRatio="none">
                    <path d="M0 9c50-6 100-6 200 0" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  </svg>
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-lg leading-relaxed animate-slide-up-spring" style={{ animationDelay: '0.2s' }}>
                Comprehensive eye care from Nigeria's trusted specialists. Advanced diagnostics, personalized treatment, and compassionate care for the whole family.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up-spring" style={{ animationDelay: '0.3s' }}>
              <Button 
                size="lg" 
                asChild 
                className="group h-14 px-8 text-base shadow-float hover:shadow-card-hover transition-all relative overflow-hidden hover:scale-105 bg-primary hover:bg-primary/90"
              >
                <Link to="/booking" className="flex items-center gap-3">
                  <span className="absolute inset-0 shimmer-bg" />
                  <Calendar weight="duotone" className="h-5 w-5 relative z-10" />
                  <span className="relative z-10">Book an Eye Exam</span>
                  <ArrowRight weight="bold" className="h-4 w-4 transition-transform group-hover:translate-x-1 relative z-10" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-14 px-8 text-base border-2 hover:bg-primary/5 hover-glow transition-all hover:scale-105">
                <Link to="/eye-care" className="flex items-center gap-3">
                  <Eye weight="light" className="h-5 w-5" />
                  Our Services
                </Link>
              </Button>
            </div>

            {/* Mobile Hero Image */}
            <div className="lg:hidden mt-8">
              <div className="rounded-2xl overflow-hidden shadow-float">
                <img
                  src={heroEyeCare}
                  alt="Soteria Eye Clinic"
                  className="w-full h-[280px] sm:h-[350px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-8 pt-6 border-t border-border/50 animate-slide-up-spring" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-3 hover-lift cursor-default group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 bg-primary/10">
                  <ShieldCheck weight="duotone" className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">Board-Certified</p>
                  <p className="text-xs text-muted-foreground">Specialist doctors</p>
                </div>
              </div>
              <div className="flex items-center gap-3 hover-lift cursor-default group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 bg-green-500/10">
                  <MapPin weight="duotone" className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">5+ Locations</p>
                  <p className="text-xs text-muted-foreground">Across Nigeria</p>
                </div>
              </div>
              <div className="flex items-center gap-3 hover-lift cursor-default group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 bg-accent/10">
                  <Clock weight="duotone" className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">15+ Years</p>
                  <p className="text-xs text-muted-foreground">Of excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image - Desktop */}
          <div className="relative hidden lg:block order-1 lg:order-2 perspective-1500">
            <div className="relative rounded-3xl overflow-hidden shadow-float">
              <img
                src={heroEyeCare}
                alt="Soteria Eye Clinic - Professional Eye Care"
                className="w-full h-[600px] object-cover animate-ken-burns"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent pointer-events-none" />
            </div>
            
            {/* Floating card - bottom left */}
            <div className="absolute -bottom-6 -left-6 bg-card p-5 rounded-2xl shadow-float border border-border/50 backdrop-blur-sm max-w-[280px] animate-float">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0 animate-pulse-soft">
                  10K+
                </div>
                <div>
                  <p className="font-semibold text-foreground">Eye Exams Completed</p>
                  <p className="text-sm text-muted-foreground mt-0.5">Trusted care for clearer vision</p>
                </div>
              </div>
            </div>

            {/* Floating card - top right */}
            <div className="absolute -top-4 -right-4 bg-card p-4 rounded-2xl shadow-float border border-border/50 backdrop-blur-sm animate-float-slow" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                  👁️
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Book Now</p>
                  <p className="font-semibold text-foreground">Eye Exam</p>
                  <p className="text-sm font-bold text-primary">Free Consultation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

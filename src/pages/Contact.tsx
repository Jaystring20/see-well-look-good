import { useSEO } from "@/hooks/useSEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Envelope, MapPin, Clock, ChatCircle, WhatsappLogo } from "@phosphor-icons/react";

const offices = [
  {
    label: "Head Office",
    address: "28 Kotie Street, Off Okumagba Ave, Warri",
    city: "Warri, Delta State",
  },
  {
    label: "Lagos Branch",
    address: "Atlantic Shopping & Ent. Centre, Chevron Drive, Lekki",
    city: "Lagos",
  },
  {
    label: "Delta Branch",
    address: "Shop 53A Delta Mall, Shoprite, Effurun",
    city: "Effurun, Delta State",
  },
  {
    label: "Uyo Branch",
    address: "Tropicana Mall, Shop GBA, Udo-Udoma Avenue",
    city: "Uyo, Akwa Ibom",
  },
];

const Contact = () => {
  useSEO({
    title: "Contact Us | Soteria Eye Clinic",
    description: "Get in touch with Soteria Eye Clinic. Call 08063363506, email info@soteriaeyeclinic.com, or visit any of our 4 locations across Nigeria.",
  });

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      detail: "08063363506",
      action: "tel:08063363506",
      color: "text-primary"
    },
    {
      icon: Envelope,
      title: "Email Us",
      detail: "info@soteriaeyeclinic.com",
      action: "mailto:info@soteriaeyeclinic.com",
      color: "text-primary"
    },
    {
      icon: WhatsappLogo,
      title: "WhatsApp",
      detail: "Chat with us",
      action: "https://wa.me/2348063363506",
      color: "text-primary"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      detail: "4 Locations Available",
      action: "/branches",
      color: "text-primary"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're here to help with all your eye care needs
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all cursor-pointer">
                  <a href={method.action} target={method.action.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    <CardContent className="p-6 text-center space-y-3">
                      <div className="inline-flex p-3 rounded-full bg-secondary">
                        <Icon weight="duotone" className={`h-6 w-6 ${method.color}`} />
                      </div>
                      <h3 className="font-semibold text-foreground">{method.title}</h3>
                      <p className="text-sm text-muted-foreground">{method.detail}</p>
                    </CardContent>
                  </a>
                </Card>
              );
            })}
          </div>

          {/* Office Locations */}
          <div className="mb-12">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6 text-center">Our Locations</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {offices.map((office) => (
                <Card key={office.label} className="hover:shadow-md transition-all">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <MapPin weight="duotone" className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-foreground text-sm">{office.label}</p>
                        <p className="text-sm text-muted-foreground">{office.address}</p>
                        <p className="text-xs text-muted-foreground">{office.city}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Send Us a Message
                </h2>
                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number (Optional)</Label>
                    <Input id="phone" type="tel" placeholder="08012345678" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="How can we help you?" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us more about your inquiry..."
                      rows={5}
                    />
                  </div>
                  <Button variant="hero" className="w-full" size="lg">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Info & Hours */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-8 space-y-6">
                  <div>
                    <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                      General Information
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Whether you have questions about our services, need help scheduling an appointment, 
                      or want to learn more about our eye care offerings, we're here to assist you.
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-border">
                    <div className="flex items-start gap-3">
                      <Clock weight="duotone" className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground mb-1">Office Hours</p>
                        <p className="text-sm text-muted-foreground">Monday - Saturday: 9:00am – 6:00pm</p>
                        <p className="text-sm text-muted-foreground">Sunday: Closed</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone weight="duotone" className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground mb-1">Phone Support</p>
                        <p className="text-sm text-muted-foreground">Available during office hours</p>
                        <a href="tel:08063363506" className="text-sm text-primary hover:underline">
                          08063363506
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Envelope weight="duotone" className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground mb-1">Email</p>
                        <a href="mailto:info@soteriaeyeclinic.com" className="text-sm text-primary hover:underline block">
                          info@soteriaeyeclinic.com
                        </a>
                        <a href="mailto:support@soteriaeyeclinic.com" className="text-sm text-primary hover:underline block">
                          support@soteriaeyeclinic.com
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-gold">
                <CardContent className="p-8 text-center space-y-4">
                  <h3 className="text-2xl font-display font-bold text-accent-foreground">
                    Emergency Eye Care
                  </h3>
                  <p className="text-accent-foreground/90">
                    For urgent eye care needs, please call us immediately or visit the nearest branch.
                  </p>
                  <Button variant="secondary" size="lg" asChild>
                    <a href="tel:08063363506">Call Now: 08063363506</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
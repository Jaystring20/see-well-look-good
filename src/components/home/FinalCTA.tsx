import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarCheck } from "@phosphor-icons/react";

export const FinalCTA = () => {
  return (
    <section className="py-20 feature-navy relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <p className="text-primary font-medium uppercase tracking-widest text-sm mb-4">Ready to transform your vision?</p>
        <h2 className="text-3xl sm:text-5xl font-display font-semibold text-white mb-6 leading-tight">
          Taking care of your eyes is one decision you'll never regret.
        </h2>
        <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
          Book your visit today and experience expert eye care in a warm, professional setting.
        </p>
        <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link to="/booking" className="inline-flex items-center gap-2">
            <CalendarCheck weight="fill" className="h-5 w-5" />
            Book an Appointment
          </Link>
        </Button>
      </div>
    </section>
  );
};

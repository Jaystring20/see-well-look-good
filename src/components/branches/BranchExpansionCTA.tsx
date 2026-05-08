import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

export const BranchExpansionCTA = () => {
  return (
    <Card className="mt-16 gradient-hero overflow-hidden border-0">
      <CardContent className="p-8 sm:p-12 text-center space-y-4">
        <h2 className="text-3xl font-display font-bold text-primary-foreground">
          Can't Find a Nearby Location?
        </h2>
        <p className="text-primary-foreground/90 max-w-2xl mx-auto">
          We're expanding! Contact us to learn about upcoming clinics or to request a Soteria
          location in your area.
        </p>
        <Button variant="secondary" size="lg" asChild>
          <Link to="/contact">Contact Us</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

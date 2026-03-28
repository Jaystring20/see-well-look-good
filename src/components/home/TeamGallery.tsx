import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const teamMembers = [
  {
    name: "Dr. Mac-Asore",
    role: "Medical Director",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_8921-Copy-scaled.jpg",
  },
  {
    name: "Mrs. Harriet Mac-Asore",
    role: "CEO",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/08/PHOTO-2025-08-27-17-31-17.jpg",
  },
  {
    name: "Clinical Team",
    role: "Optometrist",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_9133-scaled.jpg",
  },
  {
    name: "Clinical Team",
    role: "Ophthalmologist",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_9111-scaled.jpg",
  },
  {
    name: "Support Staff",
    role: "Patient Care",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_8976-scaled.jpg",
  },
  {
    name: "Support Staff",
    role: "Reception",
    image: "https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_8933-scaled.jpg",
  },
];

export const TeamGallery = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-primary font-medium uppercase tracking-widest text-sm mb-3">
            Our Team
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-foreground mb-4">
            Meet the Experts Behind Your Eye Care
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            75 dedicated professionals across 3 cities, committed to protecting and enhancing your vision
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] animate-pop-in"
              style={{ animationDelay: `${0.1 + index * 0.08}s` }}
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-semibold text-white text-sm">{member.name}</p>
                <p className="text-white/70 text-xs">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg" asChild>
            <Link to="/about">Learn More About Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
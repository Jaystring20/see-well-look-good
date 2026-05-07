import { Sparkle, UsersThree, Leaf } from "@phosphor-icons/react";

const items = [
  {
    icon: Sparkle,
    title: "Expertise & Experience",
    desc: "Years of industry experience — our skilled team brings unparalleled knowledge to every eye.",
  },
  {
    icon: UsersThree,
    title: "Customized Solutions",
    desc: "We use customized vision plans to fit every lifestyle and age group.",
  },
  {
    icon: Leaf,
    title: "Modern, Evidence-Based Care",
    desc: "We use modern equipment and evidence-based clinical techniques.",
  },
];

export const CommitmentToExcellence = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-primary font-medium uppercase tracking-widest text-sm mb-3">Why Choose Soteria?</p>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-foreground mb-4">
            Our Commitment to Excellence
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg hover:border-primary/30 transition-all animate-pop-in"
                style={{ animationDelay: `${0.1 + i * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon weight="duotone" className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

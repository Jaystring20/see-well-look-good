const projects = [
  { src: "https://soteriaeyeclinic.com/wp-content/uploads/2025/06/about-us-768x1154-1.jpg", caption: "Soteria Banner" },
  { src: "https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_8937-scaled.jpg", caption: "Photochromic Lenses" },
  { src: "https://soteriaeyeclinic.com/wp-content/uploads/2025/06/TRI_8907-681x1024-1.jpg", caption: "Clinical Excellence" },
  { src: "https://soteriaeyeclinic.com/wp-content/uploads/2025/08/PHOTO-2025-08-27-17-29-17-2.jpg", caption: "Patient Care" },
];

export const ProjectsGallery = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-primary font-medium uppercase tracking-widest text-sm mb-3">Our Work</p>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-foreground mb-4">
            A Look Inside Our Clinics
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((p, i) => (
            <div
              key={i}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] animate-pop-in"
              style={{ animationDelay: `${0.05 + i * 0.08}s` }}
            >
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-white text-sm font-medium">{p.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

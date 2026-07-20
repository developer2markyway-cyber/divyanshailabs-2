import { RevealGroup, RevealItem } from "../motion/Reveal";
import { SectionHeading } from "../common/SectionHeading";
import { SERVICES } from "../../data/content";

export const ServicesGrid = ({ limit }) => {
  const items = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <section data-testid="services-section" className="relative py-24 md:py-32 bg-navy-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          eyebrow="What We Do"
          title="Software development & technology services"
          desc="Beyond training, we build. Our engineering teams deliver production-grade software and digital transformation for growing businesses."
        />

        <RevealGroup className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((s) => {
            const Icon = s.icon;
            return (
              <RevealItem
                key={s.title}
                className="group relative overflow-hidden rounded-3xl glass p-8 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold/5 blur-xl transition-all duration-500 group-hover:bg-gold/15" />
                <Icon size={30} strokeWidth={1.5} className="text-gold relative" />
                <h3 className="mt-6 text-xl font-semibold text-white relative">{s.title}</h3>
                <p className="mt-3 text-sm text-white/60 leading-relaxed relative">{s.desc}</p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
};

export default ServicesGrid;

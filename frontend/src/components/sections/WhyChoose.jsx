import { RevealGroup, RevealItem } from "../motion/Reveal";
import { SectionHeading } from "../common/SectionHeading";
import { WHY_CHOOSE } from "../../data/content";

export const WhyChoose = () => (
  <section data-testid="why-choose-section" className="relative py-24 md:py-32 bg-navy-deep">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <SectionHeading
        eyebrow="Why Choose Us"
        title="The Divyansh AI Labs advantage"
        desc="Everything we build is engineered around one outcome — turning ambitious learners into confident, job-ready professionals."
      />

      <RevealGroup className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {WHY_CHOOSE.map((item, i) => {
          const Icon = item.icon;
          const featured = i === 0 || i === 5;
          return (
            <RevealItem
              key={item.title}
              className={`group glass rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 ${
                featured ? "lg:row-span-1" : ""
              }`}
            >
              <div className="h-14 w-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 transition-colors duration-500 group-hover:bg-gold">
                <Icon size={26} strokeWidth={1.5} className="text-gold transition-colors duration-500 group-hover:text-black" />
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm text-white/60 leading-relaxed">{item.desc}</p>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </div>
  </section>
);

export default WhyChoose;

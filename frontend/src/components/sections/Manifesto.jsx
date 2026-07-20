import { motion } from "framer-motion";
import { Reveal } from "../motion/Reveal";
import { SectionHeading } from "../common/SectionHeading";
import { MANIFESTO, IMAGES } from "../../data/content";

export const Manifesto = () => (
  <section data-testid="manifesto-section" className="relative py-24 md:py-32 bg-navy-dark overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow="About the Institute"
            title="Where ambition meets industry-ready expertise"
            desc="Divyansh AI Labs is a premium AI & technology training institute built on a simple belief — learning should be practical, career-focused and aligned with what the industry truly needs."
          />
          <Reveal delay={0.2}>
            <div className="mt-10 relative rounded-3xl overflow-hidden">
              <img src={IMAGES.office} alt="Programmers collaborating" className="w-full h-80 object-cover" loading="lazy" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
              <div className="absolute bottom-4 left-4 glass rounded-2xl px-5 py-3">
                <p className="text-gold font-bold text-2xl">100%</p>
                <p className="text-white/70 text-xs">Practical, project-led learning</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="space-y-10">
          {MANIFESTO.map((m, i) => (
            <motion.div
              key={m.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative glass rounded-3xl p-8 md:p-10"
            >
              <span className="font-serif italic text-7xl md:text-8xl text-white/10 select-none absolute -top-4 right-6 leading-none">
                {m.n}
              </span>
              <div className="relative">
                <div className="h-1 w-10 bg-gold mb-6" />
                <h3 className="text-2xl md:text-3xl font-semibold text-white">{m.title}</h3>
                <p className="mt-4 text-white/60 leading-relaxed">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Manifesto;

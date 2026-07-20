import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RevealGroup, RevealItem } from "../motion/Reveal";
import { SectionHeading } from "../common/SectionHeading";
import { PLACEMENT } from "../../data/content";

export const Placement = () => (
  <section data-testid="placement-section" className="relative py-24 md:py-32 bg-navy-deep overflow-hidden">
    <div className="pointer-events-none absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-gold/5 blur-[120px]" />
    <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <SectionHeading
          eyebrow="Placement Assistance"
          title="Your career, our commitment"
          desc="From your first resume to your final offer letter, our placement team stands beside you with end-to-end career support designed to get you hired."
        />
        <RevealGroup className="grid grid-cols-2 gap-4">
          {PLACEMENT.map((p) => (
            <RevealItem
              key={p}
              className="group glass rounded-2xl p-6 transition-all duration-500 hover:border-gold/50 hover:-translate-y-1"
            >
              <div className="h-2 w-2 rounded-full bg-gold mb-4 transition-all duration-500 group-hover:w-8" />
              <p className="text-white font-medium">{p}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mt-16 glass rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <div>
          <h3 className="text-3xl md:text-4xl font-bold text-white">Ready to build your career?</h3>
          <p className="mt-3 text-white/60">Join thousands of students who transformed their future with Divyansh AI Labs.</p>
        </div>
        <Link
          to="/contact"
          data-testid="placement-cta"
          className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-black transition-all duration-300 hover:bg-white hover:gap-3"
        >
          Apply Today <ArrowRight size={18} />
        </Link>
      </motion.div>
    </div>
  </section>
);

export default Placement;

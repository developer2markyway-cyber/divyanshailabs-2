import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { IMAGES } from "../../data/content";

const Panel = ({ img, eyebrow, title, desc, points, cta, reverse }) => (
  <div className={`grid lg:grid-cols-2 gap-12 items-center ${reverse ? "lg:[direction:rtl]" : ""}`}>
    <motion.div
      initial={{ opacity: 0, x: reverse ? 40 : -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-3xl overflow-hidden [direction:ltr]"
    >
      <img src={img} alt={title} className="w-full h-[420px] object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 to-transparent" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="[direction:ltr]"
    >
      <div className="inline-flex items-center gap-2 mb-5">
        <span className="h-px w-8 bg-gold" />
        <span className="text-gold text-xs font-semibold uppercase tracking-[0.25em]">{eyebrow}</span>
      </div>
      <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">{title}</h3>
      <p className="mt-5 text-white/60 leading-relaxed">{desc}</p>
      <ul className="mt-7 space-y-3">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-3 text-white/80">
            <CheckCircle2 size={20} className="text-gold shrink-0" /> {p}
          </li>
        ))}
      </ul>
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold px-6 py-3 font-semibold text-gold transition-all duration-300 hover:bg-gold hover:text-black"
      >
        {cta} <ArrowRight size={18} />
      </Link>
    </motion.div>
  </div>
);

export const TrainingInternship = () => (
  <section data-testid="training-internship-section" className="relative py-24 md:py-32 bg-navy-deep">
    <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24">
      <Panel
        img={IMAGES.students}
        eyebrow="Corporate Training"
        title="Upskill your teams for the AI era"
        desc="Tailored, outcome-driven corporate training programs that equip your workforce with the practical skills modern technology demands."
        points={["Customised curriculum for your stack", "Hands-on labs & live projects", "Flexible on-site or remote delivery"]}
        cta="Request a Proposal"
      />
      <Panel
        reverse
        img={IMAGES.internship}
        eyebrow="Internship Programs"
        title="Real experience that gets you hired"
        desc="Structured internship programs that bridge the gap between learning and employment — work on live projects mentored by industry professionals."
        points={["Industry-grade live projects", "Mentorship from working professionals", "Certificate & placement support"]}
        cta="Apply for Internship"
      />
    </div>
  </section>
);

export default TrainingInternship;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";
import { TESTIMONIALS } from "../../data/content";

export const Testimonials = () => {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (d) => {
    setDir(d);
    setI((prev) => (prev + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  const t = TESTIMONIALS[i];

  return (
    <section data-testid="testimonials-section" className="relative py-24 md:py-32 bg-navy-dark overflow-hidden">
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-gold/5 blur-[120px]" />
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative">
        <SectionHeading eyebrow="Success Stories" title="Hear from our placed students" align="center" />

        <div className="mt-14 relative min-h-[320px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-8 md:p-12 text-center"
            >
              <Quote size={44} className="text-gold mx-auto mb-6" />
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} size={18} className="text-gold fill-gold" />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed max-w-3xl mx-auto">
                "{t.quote}"
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <img src={t.img} alt={t.name} className="h-14 w-14 rounded-full object-cover border-2 border-gold" loading="lazy" />
                <div className="text-left">
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-gold text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            data-testid="testimonial-prev"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="h-11 w-11 rounded-full glass flex items-center justify-center text-white hover:bg-gold hover:text-black transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => { setDir(idx > i ? 1 : -1); setI(idx); }}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${idx === i ? "w-8 bg-gold" : "w-2 bg-white/25"}`}
              />
            ))}
          </div>
          <button
            data-testid="testimonial-next"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="h-11 w-11 rounded-full glass flex items-center justify-center text-white hover:bg-gold hover:text-black transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

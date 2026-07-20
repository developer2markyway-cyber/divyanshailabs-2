import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";
import { FAQS } from "../../data/content";

export const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section data-testid="faq-section" className="relative py-24 md:py-32 bg-navy-dark">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" align="center" />
        <div className="mt-14 space-y-4">
          {FAQS.map((f, i) => {
            const active = open === i;
            return (
              <div
                key={i}
                data-testid={`faq-item-${i}`}
                className={`glass rounded-2xl overflow-hidden transition-colors duration-300 ${active ? "border-gold/40" : ""}`}
              >
                <button
                  onClick={() => setOpen(active ? -1 : i)}
                  data-testid={`faq-toggle-${i}`}
                  aria-expanded={active}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className={`font-semibold text-lg ${active ? "text-gold" : "text-white"}`}>{f.q}</span>
                  <motion.span animate={{ rotate: active ? 45 : 0 }} transition={{ duration: 0.3 }} className={active ? "text-gold" : "text-white/60"}>
                    <Plus size={22} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-6 pb-6 text-white/60 leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

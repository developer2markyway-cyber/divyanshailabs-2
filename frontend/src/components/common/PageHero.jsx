import { motion } from "framer-motion";

// Reusable page hero for inner pages (About, Courses, Services, Contact)
export const PageHero = ({ eyebrow, title, desc, image }) => (
  <section data-testid="page-hero" className="relative pt-40 pb-24 md:pt-48 md:pb-28 overflow-hidden bg-navy-deep grain">
    {image && (
      <div className="absolute inset-0 z-0">
        <img src={image} alt="" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/70 to-navy-deep" />
      </div>
    )}
    <div className="pointer-events-none absolute -top-20 right-10 h-72 w-72 rounded-full bg-gold/10 blur-[120px] z-0" />
    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="inline-flex items-center gap-2 mb-5">
          <span className="h-px w-8 bg-gold" />
          <span className="text-gold text-xs font-semibold uppercase tracking-[0.25em]">{eyebrow}</span>
        </div>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.98] text-white max-w-4xl"
      >
        {title}
      </motion.h1>
      {desc && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-2xl text-lg text-white/60 font-light leading-relaxed"
        >
          {desc}
        </motion.p>
      )}
    </div>
  </section>
);

export default PageHero;

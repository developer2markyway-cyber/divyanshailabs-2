import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Play, Star } from "lucide-react";
import { MaskedText } from "../motion/MaskedText";
import { IMAGES } from "../../data/content";

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} data-testid="hero-section" className="relative min-h-screen flex items-center overflow-hidden bg-navy-deep grain">
      {/* Parallax background */}
      <motion.div style={{ y: yBg, scale: scaleBg }} className="absolute inset-0 z-0">
        <img src={IMAGES.heroBg} alt="" className="h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy-deep/60 to-navy-deep" />
        <div className="absolute inset-0 bg-navy-deep/40" />
      </motion.div>

      {/* Floating gold shapes */}
      <motion.div
        animate={{ y: [0, -30, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[10%] top-[22%] h-40 w-40 rounded-full bg-gold/10 blur-2xl z-0"
      />
      <motion.div
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[6%] bottom-[18%] h-28 w-28 rounded-full bg-gold/15 blur-xl z-0"
      />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-8"
        >
          <Star size={14} className="text-gold fill-gold" />
          <span className="text-white/80 text-sm">Building Tomorrow's AI Professionals</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter leading-[0.98] text-white">
          <MaskedText
            lines={["Master AI, Data Science", "& Software Development"]}
            delay={0.5}
          />
          <MaskedText
            lines={["with the light of learning"]}
            delay={0.8}
            lineClass="text-gold font-serif italic font-semibold tracking-tight"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-8 max-w-xl text-base md:text-lg text-white/70 font-light leading-relaxed"
        >
          Learn from experienced industry professionals through practical training, live projects, certifications and dedicated placement support.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/products"
            data-testid="hero-explore-btn"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-black transition-all duration-300 hover:bg-white hover:gap-3"
          >
            Explore Courses <ArrowRight size={18} />
          </Link>
          <Link
            to="/contact"
            data-testid="hero-enquire-btn"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:border-gold hover:text-gold"
          >
            <Play size={16} /> Enquire Now
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
        <div className="h-10 w-6 rounded-full border border-white/25 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-gold"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

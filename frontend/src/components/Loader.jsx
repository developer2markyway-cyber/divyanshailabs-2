import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LOGO_URL } from "../data/content";

// Premium on-load loader. Self-removes on a guaranteed timer (no AnimatePresence
// dependency) so it can never get stuck.
export const Loader = () => {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 1600);
    const t2 = setTimeout(() => setHidden(true), 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      data-testid="page-loader"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-deep transition-opacity duration-500"
      style={{ opacity: fading ? 0 : 1, pointerEvents: fading ? "none" : "auto" }}
    >
      <motion.img
        src={LOGO_URL}
        alt="Divyansh AI Labs"
        className="w-24 h-24 object-contain glow-gold"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="mt-8 h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-gold"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </div>
      <p className="mt-5 text-xs uppercase tracking-[0.4em] text-white/50">
        The Light of Timeless Learning
      </p>
    </div>
  );
};

export default Loader;

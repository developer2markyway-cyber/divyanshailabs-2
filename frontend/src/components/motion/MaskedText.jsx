import { motion } from "framer-motion";

// Masked line-by-line reveal for hero headings.
// Pass `lines` as an array of strings (or JSX). Each line animates up from behind a mask.
export const MaskedText = ({ lines = [], className = "", delay = 0, lineClass = "" }) => {
  return (
    <span className={className} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line" aria-hidden="true">
          <motion.span
            className={`block ${lineClass}`}
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.9,
              delay: delay + i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

export default MaskedText;

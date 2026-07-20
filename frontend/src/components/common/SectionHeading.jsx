import { Reveal } from "../motion/Reveal";

export const SectionHeading = ({ eyebrow, title, desc, align = "left", light = false }) => (
  <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
    {eyebrow && (
      <Reveal>
        <div className={`inline-flex items-center gap-2 mb-5 ${align === "center" ? "justify-center" : ""}`}>
          <span className="h-px w-8 bg-gold" />
          <span className="text-gold text-xs font-semibold uppercase tracking-[0.25em]">{eyebrow}</span>
        </div>
      </Reveal>
    )}
    <Reveal delay={0.05}>
      <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] ${light ? "text-navy-deep" : "text-white"}`}>
        {title}
      </h2>
    </Reveal>
    {desc && (
      <Reveal delay={0.1}>
        <p className={`mt-6 text-base md:text-lg font-light leading-relaxed ${light ? "text-navy/70" : "text-white/60"}`}>
          {desc}
        </p>
      </Reveal>
    )}
  </div>
);

export default SectionHeading;

import Marquee from "react-fast-marquee";
import { Reveal } from "../motion/Reveal";
import { TRUSTED } from "../../data/content";

export const TrustedCompanies = () => (
  <section data-testid="trusted-section" className="relative py-20 bg-navy-deep">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <Reveal className="text-center mb-12">
        <p className="text-white/50 text-sm uppercase tracking-[0.3em]">Our students work at</p>
      </Reveal>
    </div>
    <Marquee speed={40} gradient={false} pauseOnHover>
      {TRUSTED.map((name, i) => (
        <div
          key={i}
          className="mx-8 flex items-center justify-center rounded-2xl glass px-10 py-5 min-w-[180px] opacity-70 hover:opacity-100 transition-opacity duration-300"
        >
          <span className="text-2xl font-bold text-white/80 tracking-wide">{name}</span>
        </div>
      ))}
    </Marquee>
  </section>
);

export default TrustedCompanies;

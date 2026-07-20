import { Reveal } from "../motion/Reveal";
import { Counter } from "../motion/Counter";
import { STATS } from "../../data/content";

export const Stats = () => (
  <section data-testid="stats-section" className="relative py-20 md:py-24 bg-navy-dark border-y border-white/10">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="text-center">
            <div className="text-5xl md:text-6xl font-black text-gold tracking-tight">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-3 text-white/60 text-sm md:text-base uppercase tracking-wider">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;

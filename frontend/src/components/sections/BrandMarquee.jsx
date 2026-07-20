import Marquee from "react-fast-marquee";

const ITEMS = ["AI", "DATA SCIENCE", "CLOUD", "SAP", "DEVOPS", "GENERATIVE AI", "CYBER SECURITY", "FULL STACK"];

export const BrandMarquee = () => (
  <div data-testid="brand-marquee" className="relative border-y border-white/10 bg-navy-dark py-8 overflow-hidden">
    <Marquee speed={35} gradient={false} pauseOnHover>
      {ITEMS.map((item, i) => (
        <div key={i} className="flex items-center">
          <span className="mx-10 text-4xl md:text-6xl font-black text-white/10 tracking-tight uppercase">{item}</span>
          <span className="text-gold font-serif italic text-4xl md:text-6xl">•</span>
        </div>
      ))}
    </Marquee>
  </div>
);

export default BrandMarquee;

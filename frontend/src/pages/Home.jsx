import { Hero } from "../components/sections/Hero";
import { BrandMarquee } from "../components/sections/BrandMarquee";
import { WhyChoose } from "../components/sections/WhyChoose";
import { Manifesto } from "../components/sections/Manifesto";
import { Stats } from "../components/sections/Stats";
import { CoursesGrid } from "../components/sections/CoursesGrid";
import { ServicesGrid } from "../components/sections/ServicesGrid";
import { TrainingInternship } from "../components/sections/TrainingInternship";
import { Testimonials } from "../components/sections/Testimonials";
import { TrustedCompanies } from "../components/sections/TrustedCompanies";
import { Placement } from "../components/sections/Placement";
import { FAQ } from "../components/sections/FAQ";
import { ContactSection } from "../components/sections/ContactSection";

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <BrandMarquee />
      <WhyChoose />
      <Manifesto />
      <Stats />
      <CoursesGrid featured />
      <ServicesGrid limit={4} />
      <TrainingInternship />
      <Testimonials />
      <TrustedCompanies />
      <Placement />
      <FAQ />
      <ContactSection />
    </div>
  );
}

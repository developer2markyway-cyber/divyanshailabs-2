import { PageHero } from "../components/common/PageHero";
import { ServicesGrid } from "../components/sections/ServicesGrid";
import { TrainingInternship } from "../components/sections/TrainingInternship";
import { Stats } from "../components/sections/Stats";
import { ContactSection } from "../components/sections/ContactSection";
import { IMAGES } from "../data/content";

export default function Services() {
  return (
    <div data-testid="services-page">
      <PageHero
        eyebrow="Services"
        title="Technology services that scale with you"
        desc="Beyond training, we build. From custom software and AI solutions to cloud and corporate training — we deliver production-grade technology for growing businesses."
        image={IMAGES.students}
      />
      <ServicesGrid />
      <TrainingInternship />
      <Stats />
      <ContactSection showMap={false} />
    </div>
  );
}

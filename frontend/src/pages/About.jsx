import { PageHero } from "../components/common/PageHero";
import { Manifesto } from "../components/sections/Manifesto";
import { WhyChoose } from "../components/sections/WhyChoose";
import { Stats } from "../components/sections/Stats";
import { Placement } from "../components/sections/Placement";
import { Testimonials } from "../components/sections/Testimonials";
import { IMAGES } from "../data/content";

export default function About() {
  return (
    <div data-testid="about-page">
      <PageHero
        eyebrow="About Us"
        title="Building tomorrow's technology professionals"
        desc="Divyansh AI Labs is a premium AI & technology training institute — transforming ambitious learners into confident, job-ready experts through practical, industry-aligned learning."
        image={IMAGES.office}
      />
      <Manifesto />
      <Stats />
      <WhyChoose />
      <Testimonials />
      <Placement />
    </div>
  );
}

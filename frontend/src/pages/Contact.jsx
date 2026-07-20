import { PageHero } from "../components/common/PageHero";
import { ContactSection } from "../components/sections/ContactSection";
import { FAQ } from "../components/sections/FAQ";
import { IMAGES } from "../data/content";

export default function Contact() {
  return (
    <div data-testid="contact-page">
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your future"
        desc="Whether you're planning your next career move or scaling your business with technology — our team is here to help."
        image={IMAGES.office}
      />
      <ContactSection />
      <FAQ />
    </div>
  );
}

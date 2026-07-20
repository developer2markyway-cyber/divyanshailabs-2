import { PageHero } from "../components/common/PageHero";
import { CoursesGrid } from "../components/sections/CoursesGrid";
import { FAQ } from "../components/sections/FAQ";
import { ContactSection } from "../components/sections/ContactSection";
import { IMAGES } from "../data/content";

export default function Products() {
  return (
    <div data-testid="products-page">
      <PageHero
        eyebrow="Products / Courses"
        title="Explore our industry-ready programs"
        desc="From AI & Data Science to our all-new SAP Training track — every course is built around live projects, certification and dedicated placement support."
        image={IMAGES.sap}
      />
      <CoursesGrid showSearch />
      <FAQ />
      <ContactSection showMap={false} />
    </div>
  );
}

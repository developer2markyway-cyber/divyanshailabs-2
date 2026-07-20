import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { RevealGroup } from "../motion/Reveal";
import { SectionHeading } from "../common/SectionHeading";
import { CourseCard } from "../common/CourseCard";
import { EnrollDialog } from "../common/EnrollDialog";
import { COURSES, FEATURED_COURSE_IDS } from "../../data/content";

export const CoursesGrid = ({ featured = false, showSearch = false }) => {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(null);

  const base = featured ? COURSES.filter((c) => FEATURED_COURSE_IDS.includes(c.id)) : COURSES;

  const filtered = useMemo(() => {
    if (!query.trim()) return base;
    const q = query.toLowerCase();
    return base.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.modules.some((m) => m.toLowerCase().includes(q))
    );
  }, [query, base]);

  return (
    <section data-testid="courses-section" className="relative py-24 md:py-32 bg-navy-deep">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <SectionHeading
            eyebrow="Featured Courses"
            title="Programs designed for tomorrow's careers"
            desc="Industry-relevant courses crafted to make you job-ready — including our all-new SAP Training track."
          />
          {showSearch && (
            <div className="relative w-full lg:w-80 shrink-0">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                data-testid="course-search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses, e.g. SAP, Cloud..."
                className="w-full rounded-full bg-white/5 border border-white/15 pl-11 pr-5 py-3 text-white placeholder-white/40 outline-none focus:border-gold transition-colors"
              />
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <p data-testid="no-courses" className="mt-16 text-center text-white/50">No courses match "{query}".</p>
        ) : (
          <RevealGroup className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c) => (
              <CourseCard key={c.id} course={c} onEnroll={setActive} />
            ))}
          </RevealGroup>
        )}
      </div>

      <EnrollDialog course={active} onClose={() => setActive(null)} />
    </section>
  );
};

export default CoursesGrid;

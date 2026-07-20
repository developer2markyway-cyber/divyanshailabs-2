import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";

export const CourseCard = ({ course, onEnroll }) => {
  const Icon = course.icon;
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
      }}
      data-testid={`course-card-${course.id}`}
      className={`group relative flex flex-col rounded-3xl p-7 overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
        course.highlight
          ? "bg-gold text-black"
          : "glass hover:border-gold/50"
      }`}
    >
      {course.highlight && (
        <div className="absolute z-20 -right-10 top-6 rotate-45 bg-black text-gold text-xs font-bold px-12 py-1 tracking-wider">
          NEW
        </div>
      )}

      <div className="relative -mx-7 -mt-7 mb-8 h-44 overflow-hidden">
        <img
          src={course.img}
          alt={course.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className={`absolute inset-0 ${course.highlight ? "bg-gradient-to-t from-[#fdd707] via-[#fdd707]/30 to-transparent" : "bg-gradient-to-t from-[#001529] via-[#001529]/50 to-transparent"}`} />
        <span className={`absolute top-4 ${course.highlight ? "left-4" : "right-4"} inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium backdrop-blur-md ${course.highlight ? "bg-black/80 text-gold" : "bg-black/50 text-white"}`}>
          <Clock size={13} /> {course.duration}
        </span>
        <div className={`absolute -bottom-6 left-7 h-14 w-14 rounded-2xl flex items-center justify-center border ${course.highlight ? "bg-black border-black" : "bg-navy-deep border-white/10"}`}>
          <Icon size={26} strokeWidth={1.5} className="text-gold" />
        </div>
      </div>

      <h3 className={`mt-1 text-2xl font-bold ${course.highlight ? "text-black" : "text-white"}`}>{course.title}</h3>
      <p className={`mt-3 text-sm leading-relaxed ${course.highlight ? "text-black/70" : "text-white/60"}`}>{course.short}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {course.modules.slice(0, 4).map((m) => (
          <span
            key={m}
            className={`text-xs px-3 py-1 rounded-full ${
              course.highlight ? "bg-black/10 text-black/80" : "bg-white/5 text-white/70 border border-white/10"
            }`}
          >
            {m}
          </span>
        ))}
        {course.modules.length > 4 && (
          <span className={`text-xs px-3 py-1 rounded-full ${course.highlight ? "bg-black/10 text-black/80" : "bg-white/5 text-white/70 border border-white/10"}`}>
            +{course.modules.length - 4}
          </span>
        )}
      </div>

      <div className="mt-auto pt-7 flex items-center gap-3">
        <button
          onClick={() => onEnroll?.(course)}
          data-testid={`enroll-btn-${course.id}`}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
            course.highlight
              ? "bg-black text-gold hover:bg-navy-deep"
              : "bg-gold text-black hover:bg-white"
          }`}
        >
          Enroll Now
        </button>
        <Link
          to="/products"
          data-testid={`learn-more-btn-${course.id}`}
          className={`inline-flex items-center gap-1.5 text-sm font-medium group/link ${
            course.highlight ? "text-black/80 hover:text-black" : "text-white/70 hover:text-gold"
          }`}
        >
          Learn More
          <ArrowRight size={15} className="transition-transform duration-300 group-hover/link:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};

export default CourseCard;

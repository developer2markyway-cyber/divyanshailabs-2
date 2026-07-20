import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Send, MapPin, Phone, Mail } from "lucide-react";
import { NAV_LINKS, COURSES, SERVICES, CONTACT, LOGO_URL } from "../data/content";
import { subscribeNewsletter } from "../lib/api";

const socials = [
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "Twitter" },
  { icon: Facebook, label: "Facebook" },
  { icon: Youtube, label: "YouTube" },
];

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubscribe = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    try {
      setLoading(true);
      await subscribeNewsletter(email);
      toast.success("Subscribed! Welcome to Divyansh AI Labs.");
      setEmail("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer data-testid="footer" className="relative bg-navy-dark border-t border-white/10 pt-20 pb-8 overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Newsletter */}
        <div className="glass rounded-3xl p-8 md:p-12 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white">Stay ahead of the curve</h3>
            <p className="text-white/60 mt-2 max-w-md">Get course launches, career tips and industry insights in your inbox.</p>
          </div>
          <form onSubmit={onSubscribe} data-testid="newsletter-form" className="w-full lg:w-auto flex items-center gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="newsletter-email-input"
              placeholder="Enter your email"
              className="w-full lg:w-72 rounded-full bg-white/5 border border-white/15 px-5 py-3 text-white placeholder-white/40 outline-none focus:border-gold transition-colors"
            />
            <button
              type="submit"
              disabled={loading}
              data-testid="newsletter-submit"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-black transition-all hover:bg-white disabled:opacity-60"
            >
              {loading ? "..." : <>Subscribe <Send size={16} /></>}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src={LOGO_URL} alt="Divyansh AI Labs" className="h-12 w-12 object-contain" />
              <span className="text-white font-bold text-xl">DIVYANSH AI LABS</span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-sm">
              A premium AI &amp; technology training institute transforming learners into confident, job-ready technology experts through practical, industry-aligned learning.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  data-testid={`social-${s.label.toLowerCase()}`}
                  className="h-10 w-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-black hover:bg-gold transition-all duration-300"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-white/60 hover:text-white transition-colors text-sm">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-5 text-sm uppercase tracking-wider">Courses</h4>
            <ul className="space-y-3">
              {COURSES.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link to="/products" className="text-white/60 hover:text-white transition-colors text-sm">{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-5 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Phone size={18} className="text-gold shrink-0" />
                <a href={`tel:${CONTACT.phone}`} className="hover:text-white transition-colors">{CONTACT.phone}</a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Mail size={18} className="text-gold shrink-0" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors">{CONTACT.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">© {new Date().getFullYear()} Divyansh AI Labs. All rights reserved.</p>
          <p className="text-white/40 text-sm">The Light of Timeless Learning</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

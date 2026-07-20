import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail, Clock } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "../motion/Reveal";
import { SectionHeading } from "../common/SectionHeading";
import { CONTACT, COURSES } from "../../data/content";
import { submitContact } from "../../lib/api";

const empty = { name: "", email: "", phone: "", course: "", message: "" };

export const ContactSection = ({ showMap = true }) => {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "Enter a valid email";
    if (form.phone && !/^[0-9+\-\s()]{7,20}$/.test(form.phone)) er.phone = "Enter a valid phone";
    if (form.message.trim().length < 5) er.message = "Message is too short";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setLoading(true);
      await submitContact(form);
      toast.success("Message sent! We'll get back to you soon.");
      setForm(empty);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const info = [
    { icon: MapPin, label: "Visit Us", value: CONTACT.address },
    { icon: Phone, label: "Call Us", value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
    { icon: Mail, label: "Email Us", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Clock, label: "Working Hours", value: "Mon – Sat · 9:00 AM – 7:00 PM" },
  ];

  const inputClass = (k) =>
    `w-full rounded-xl bg-white/5 border px-4 py-3 text-white placeholder-white/40 outline-none transition-colors ${
      errors[k] ? "border-red-400/70" : "border-white/15 focus:border-gold"
    }`;

  return (
    <section data-testid="contact-section" className="relative py-24 md:py-32 bg-navy-deep">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's build your future together"
          desc="Have a question about a course or a project? Send us a message and our team will respond within one business day."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <Reveal>
            <form onSubmit={submit} data-testid="contact-form" className="glass rounded-3xl p-8 md:p-10 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <input data-testid="contact-name" value={form.name} onChange={update("name")} placeholder="Full name" className={inputClass("name")} />
                  {errors.name && <p className="mt-1 text-xs text-red-400" data-testid="error-name">{errors.name}</p>}
                </div>
                <div>
                  <input data-testid="contact-email" value={form.email} onChange={update("email")} placeholder="Email address" className={inputClass("email")} />
                  {errors.email && <p className="mt-1 text-xs text-red-400" data-testid="error-email">{errors.email}</p>}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <input data-testid="contact-phone" value={form.phone} onChange={update("phone")} placeholder="Phone (optional)" className={inputClass("phone")} />
                  {errors.phone && <p className="mt-1 text-xs text-red-400" data-testid="error-phone">{errors.phone}</p>}
                </div>
                <select data-testid="contact-course" value={form.course} onChange={update("course")} className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white outline-none focus:border-gold transition-colors">
                  <option value="" className="bg-navy-dark">Interested in... (optional)</option>
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.title} className="bg-navy-dark">{c.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <textarea data-testid="contact-message" value={form.message} onChange={update("message")} rows={5} placeholder="Tell us how we can help..." className={inputClass("message")} />
                {errors.message && <p className="mt-1 text-xs text-red-400" data-testid="error-message">{errors.message}</p>}
              </div>
              <button
                type="submit"
                disabled={loading}
                data-testid="contact-submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 font-semibold text-black transition-all hover:bg-white disabled:opacity-60"
              >
                {loading ? "Sending..." : <>Send Message <Send size={16} /></>}
              </button>
            </form>
          </Reveal>

          {/* Info + Map */}
          <Reveal delay={0.1} className="flex flex-col gap-5">
            <div className="grid sm:grid-cols-2 gap-5">
              {info.map((it) => (
                <div key={it.label} className="glass rounded-2xl p-6">
                  <div className="h-11 w-11 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                    <it.icon size={20} className="text-gold" />
                  </div>
                  <p className="text-gold text-xs uppercase tracking-wider">{it.label}</p>
                  {it.href ? (
                    <a href={it.href} className="mt-1 block text-white/80 hover:text-white transition-colors text-sm">{it.value}</a>
                  ) : (
                    <p className="mt-1 text-white/80 text-sm leading-relaxed">{it.value}</p>
                  )}
                </div>
              ))}
            </div>
            {showMap && (
              <div className="glass rounded-3xl overflow-hidden flex-1 min-h-[240px]">
                <iframe
                  title="Divyansh AI Labs Location"
                  data-testid="google-map"
                  src={CONTACT.mapEmbed}
                  className="w-full h-full min-h-[240px] grayscale contrast-125 opacity-90"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

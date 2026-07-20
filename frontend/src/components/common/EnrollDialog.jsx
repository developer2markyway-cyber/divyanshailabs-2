import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import { toast } from "sonner";
import { submitEnquiry } from "../../lib/api";

export const EnrollDialog = ({ course, onClose }) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return toast.error("Please enter your name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return toast.error("Please enter a valid email");
    try {
      setLoading(true);
      await submitEnquiry({ ...form, course: course.title });
      toast.success("Enquiry sent! Our team will reach out shortly.");
      setForm({ name: "", email: "", phone: "" });
      onClose();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {course && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-testid="enroll-dialog"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md rounded-3xl bg-navy-dark border border-white/10 p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              data-testid="enroll-dialog-close"
              className="absolute right-5 top-5 text-white/50 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={22} />
            </button>
            <p className="text-gold text-xs font-semibold uppercase tracking-[0.25em]">Enroll Now</p>
            <h3 className="mt-2 text-2xl font-bold text-white">{course.title}</h3>
            <p className="mt-2 text-sm text-white/60">Fill in your details and our team will guide you through enrollment.</p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <input
                data-testid="enroll-name-input"
                value={form.name}
                onChange={update("name")}
                placeholder="Full name"
                className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-gold transition-colors"
              />
              <input
                data-testid="enroll-email-input"
                value={form.email}
                onChange={update("email")}
                placeholder="Email address"
                className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-gold transition-colors"
              />
              <input
                data-testid="enroll-phone-input"
                value={form.phone}
                onChange={update("phone")}
                placeholder="Phone (optional)"
                className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                data-testid="enroll-submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-black transition-all hover:bg-white disabled:opacity-60"
              >
                {loading ? "Sending..." : <>Submit Enquiry <Send size={16} /></>}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EnrollDialog;

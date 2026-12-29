import { useState, useEffect } from "react";
import { SpamTrapField, spamTrapValue } from "@/components/SpamTrapField";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Loader2, Sparkles, ArrowRight, ChevronDown } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { DEMO_INTEREST_OPTIONS } from "@/content/demoInterests";

interface RequestDemoModalProps {
  open: boolean;
  onClose: () => void;
}

export default function RequestDemoModal({ open, onClose }: RequestDemoModalProps) {
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", interest: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = trpc.demoRequest.submit.useMutation({
    onSuccess: () => setSubmitted(true),
    onError: (e) => setError(e.message),
  });

  // Lock body scroll while open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Reset state when reopened
  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setError(null);
      setForm({ name: "", email: "", company: "", phone: "", interest: "", message: "" });
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    // Same format as the Contact page: the chosen area leads the message.
    const interestLabel = DEMO_INTEREST_OPTIONS.find(option => option.value === form.interest)?.label;
    const messageParts: string[] = [];
    if (interestLabel) messageParts.push(`Area of Interest: ${interestLabel}`);
    if (form.message) messageParts.push(form.message);
    submit.mutate({
      website: spamTrapValue(e),
      name: form.name,
      email: form.email,
      company: form.company,
      phone: form.phone || undefined,
      message: messageParts.join("\n\n") || undefined,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal card */}
          <motion.div
            className="jcp-demo-modal-card relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            initial={{ scale: 0.92, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 24 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
          >
            {/* Gradient header */}
            <div className="relative px-6 sm:px-8 pt-6 sm:pt-8 pb-5 sm:pb-6" style={{ background: "linear-gradient(135deg, #0057FF 0%, #6B6BFF 100%)" }}>
              <button
                onClick={onClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4 text-white" />
              </button>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <span className="text-xs font-semibold text-indigo-200 uppercase tracking-wider">Free personalised demo</span>
              </div>
              <h2 className="text-2xl font-bold text-white leading-tight">
                See JCP in action<br />
                <span className="text-indigo-200 font-normal text-lg">tailored to your business</span>
              </h2>
            </div>

            {/* Body */}
            <div className="px-6 sm:px-8 py-5 sm:py-6">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center text-center py-6 gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">You're all set!</h3>
                      <p className="text-sm text-gray-500">Our team will reach out within 1 business day to schedule your personalised demo.</p>
                    </div>
                    <button
                      onClick={onClose}
                      className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white"
                      style={{ background: "#0057FF" }}
                    >
                      Close
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                  >
                    <SpamTrapField />
                    <div className="jcp-demo-form-grid grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Full name *</label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          placeholder="Priya Sharma"
                          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Work email *</label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          placeholder="priya@brand.com"
                          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
                        />
                      </div>
                    </div>
                    <div className="jcp-demo-form-grid grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Company *</label>
                        <input
                          required
                          type="text"
                          value={form.company}
                          onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                          placeholder="Acme Retail Ltd."
                          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Phone</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                          placeholder="+91 98765 43210"
                          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="demo-modal-interest" className="block text-xs font-semibold text-gray-600 mb-1">Area of Interest</label>
                      <div className="relative">
                        <select
                          id="demo-modal-interest"
                          value={form.interest}
                          onChange={e => setForm(f => ({ ...f, interest: e.target.value }))}
                          className={`w-full appearance-none px-3 py-2.5 pr-9 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all cursor-pointer ${form.interest ? "text-gray-900" : "text-gray-400"}`}
                        >
                          <option value="">Select an area</option>
                          {DEMO_INTEREST_OPTIONS.map(option => (
                            <option key={option.value} value={option.value} className="text-gray-900">{option.label}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">What would you like to see?</label>
                      <textarea
                        rows={3}
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        placeholder="e.g. omnichannel order management, AI recommendations, marketplace setup…"
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submit.isPending}
                      className="w-full h-12 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-opacity disabled:opacity-60"
                      style={{ background: "linear-gradient(135deg, #0057FF 0%, #6B6BFF 100%)" }}
                    >
                      {submit.isPending ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                      ) : (
                        <>Request my free demo <ArrowRight className="w-4 h-4" /></>
                      )}
                    </button>

                    <p className="text-[11px] text-center text-gray-400">
                      No credit card required. Our team responds within 1 business day.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

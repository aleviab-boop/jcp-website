import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useSEO } from "@/hooks/useSEO";
import {
  ShoppingCart, Store, Package, Globe, Zap, CheckCircle2,
  ArrowRight, ArrowLeft, Building2, Mail, Phone, User, MessageSquare,
  ChevronRight, Shield, Clock, Users,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const USE_CASES = [
  { id: "omnichannel", icon: ShoppingCart, label: "Omnichannel Retail", desc: "Unify online and offline commerce across every channel" },
  { id: "marketplace", icon: Globe, label: "Marketplace", desc: "Launch and scale a multi-seller marketplace" },
  { id: "quick-commerce", icon: Zap, label: "Quick Commerce", desc: "Sub-30-minute hyperlocal delivery operations" },
  { id: "in-store", icon: Store, label: "In-Store Commerce", desc: "Modern POS and store operations platform" },
  { id: "order-mgmt", icon: Package, label: "Order Management", desc: "Intelligent order routing and fulfilment orchestration" },
  { id: "other", icon: Building2, label: "Other / Not Sure", desc: "Tell us about your use case and we'll guide you" },
];

const TRUST_ITEMS = [
  { icon: Clock, label: "Response within 24 hours" },
  { icon: Users, label: "Dedicated solutions engineer" },
  { icon: Shield, label: "NDA available on request" },
];

const STEPS = ["Use Case", "Your Details", "Confirmed"];

export default function Demo() {
  useSEO({
    title: "Request a Demo — Jio Commerce Platform",
    description: "See JCP in action. Book a personalised demo with a solutions engineer and discover how JCP can power your commerce operations end-to-end.",
    keywords: "JCP demo, commerce platform demo, request demo, Jio Commerce Platform, enterprise commerce demo",
  });

  const [step, setStep] = useState(0);
  const [selectedUseCase, setSelectedUseCase] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submitMutation = trpc.demoRequest.submit.useMutation({
    onSuccess: () => setStep(2),
  });

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.company.trim()) e.company = "Company is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleNext() {
    if (step === 0 && !selectedUseCase) return;
    if (step === 1) {
      if (!validate()) return;
      submitMutation.mutate({
        name: form.name,
        company: form.company,
        email: form.email,
        phone: form.phone,
        message: `Use case: ${selectedUseCase}${form.message ? ". Notes: " + form.message : ""}`,
      });
      return;
    }
    setStep(s => s + 1);
  }

  return (
    <div className="min-h-screen bg-[#F8F8FF]">
      {/* Nav strip */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link href="/">
          <span className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-[#3635F1] flex items-center justify-center">
              <span className="text-white font-extrabold text-sm">J</span>
            </div>
            <span className="font-bold text-gray-900 text-sm">Jio Commerce Platform</span>
          </span>
        </Link>
        <div className="ml-auto flex items-center gap-4 text-sm text-gray-500">
          <span>Already a customer?</span>
          <a href="https://platform.jiocommerce.io" className="text-[#3635F1] font-semibold hover:underline">Sign in →</a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left — copy */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lg:sticky lg:top-28"
        >
          <div className="inline-flex items-center gap-2 bg-[#EEF0FF] text-[#3635F1] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-[#3635F1] animate-pulse" />
            Personalised demo — no sales pitch
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            See JCP<br />
            <span className="text-[#3635F1]">in action.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            A 45-minute session with a solutions engineer who knows your industry. We'll walk through the modules most relevant to your business — no generic slide decks.
          </p>

          {/* What to expect */}
          <div className="space-y-4 mb-10">
            {[
              { title: "Platform walkthrough", desc: "Live demo of the modules relevant to your use case — Order Management, Catalog, POS, or the full stack." },
              { title: "Architecture review", desc: "How JCP integrates with your existing ERP, WMS, and channel stack — with real integration diagrams." },
              { title: "Pricing indicative", desc: "A rough sizing based on your GMV and storefront count so you can take something back to your team." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: EASE }}
                className="flex gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-[#EEF0FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 size={14} className="text-[#3635F1]" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{item.title}</div>
                  <div className="text-gray-500 text-sm">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4">
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-xs text-gray-500">
                <Icon size={14} className="text-[#3635F1]" />
                {label}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — form card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
        >
          {/* Step indicator */}
          <div className="px-8 pt-8 pb-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              {STEPS.map((label, i) => (
                <div key={label} className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    i < step ? "bg-[#3635F1] text-white" : i === step ? "bg-[#3635F1] text-white ring-4 ring-[#EEF0FF]" : "bg-gray-100 text-gray-400"
                  }`}>
                    {i < step ? <CheckCircle2 size={14} /> : i + 1}
                  </div>
                  <span className={`text-sm font-medium ${i === step ? "text-gray-900" : "text-gray-400"}`}>{label}</span>
                  {i < STEPS.length - 1 && <ChevronRight size={14} className="text-gray-300 mx-1" />}
                </div>
              ))}
            </div>
          </div>

          <div className="p-8">
            <AnimatePresence mode="wait">
              {/* Step 0 — Use Case */}
              {step === 0 && (
                <motion.div
                  key="step0"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-2">What best describes your use case?</h2>
                  <p className="text-gray-500 text-sm mb-6">We'll tailor the demo to what matters most to you.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {USE_CASES.map(({ id, icon: Icon, label, desc }) => (
                      <button
                        key={id}
                        onClick={() => setSelectedUseCase(id)}
                        className={`text-left p-4 rounded-2xl border-2 transition-all ${
                          selectedUseCase === id
                            ? "border-[#3635F1] bg-[#EEF0FF]"
                            : "border-gray-100 hover:border-gray-200 bg-gray-50"
                        }`}
                      >
                        <Icon size={18} className={selectedUseCase === id ? "text-[#3635F1]" : "text-gray-400"} />
                        <div className="font-semibold text-gray-900 text-sm mt-2">{label}</div>
                        <div className="text-gray-500 text-xs mt-0.5 leading-snug">{desc}</div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 1 — Details */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Your details</h2>
                  <p className="text-gray-500 text-sm mb-6">We'll use these to confirm your session and send the calendar invite.</p>
                  <div className="space-y-4">
                    {[
                      { key: "name", label: "Full Name", icon: User, placeholder: "Priya Sharma", type: "text" },
                      { key: "company", label: "Company", icon: Building2, placeholder: "Reliance Retail", type: "text" },
                      { key: "email", label: "Work Email", icon: Mail, placeholder: "priya@company.com", type: "email" },
                      { key: "phone", label: "Phone (optional)", icon: Phone, placeholder: "+91 98765 43210", type: "tel" },
                    ].map(({ key, label, icon: Icon, placeholder, type }) => (
                      <div key={key}>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                        <div className="relative">
                          <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            type={type}
                            placeholder={placeholder}
                            value={form[key as keyof typeof form]}
                            onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                              errors[key] ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-[#3635F1] focus:ring-2 focus:ring-[#EEF0FF]"
                            }`}
                          />
                        </div>
                        {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
                      </div>
                    ))}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Anything specific you'd like to cover? (optional)</label>
                      <div className="relative">
                        <MessageSquare size={15} className="absolute left-3 top-3 text-gray-400" />
                        <textarea
                          placeholder="e.g. We have 200 stores and want to see how the POS integrates with our existing ERP..."
                          value={form.message}
                          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                          rows={3}
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#3635F1] focus:ring-2 focus:ring-[#EEF0FF] resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2 — Confirmed */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="w-20 h-20 rounded-full bg-[#EEF0FF] flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle2 size={40} className="text-[#3635F1]" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">You're booked in.</h2>
                  <p className="text-gray-500 text-base mb-2">
                    A solutions engineer will reach out to <strong className="text-gray-900">{form.email}</strong> within 24 hours to confirm the session time.
                  </p>
                  <p className="text-gray-400 text-sm mb-8">Check your inbox — including spam — for the calendar invite.</p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link href="/">
                      <button className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                        Back to homepage
                      </button>
                    </Link>
                    <Link href="/case-studies">
                      <button className="px-6 py-2.5 rounded-xl bg-[#3635F1] text-white text-sm font-semibold hover:bg-[#2a29d4] transition-colors flex items-center gap-2">
                        Read case studies <ArrowRight size={14} />
                      </button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            {step < 2 && (
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                {step > 0 ? (
                  <button
                    onClick={() => setStep(s => s - 1)}
                    className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    <ArrowLeft size={14} /> Back
                  </button>
                ) : <div />}
                <button
                  onClick={handleNext}
                  disabled={step === 0 && !selectedUseCase || submitMutation.isPending}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#3635F1] text-white text-sm font-semibold hover:bg-[#2a29d4] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {submitMutation.isPending ? "Submitting…" : step === 1 ? "Request Demo" : "Next"}
                  {!submitMutation.isPending && <ArrowRight size={14} />}
                </button>
              </div>
            )}
            {submitMutation.isError && (
              <p className="text-red-500 text-sm mt-3 text-center">Something went wrong. Please try again.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

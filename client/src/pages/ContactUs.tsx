import { useState } from "react";
import SiteLayout from "@/components/SiteLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, MessageSquare, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

const INTEREST_OPTIONS: Record<string, string> = {
  ecommerce: "eCommerce Platform",
  instore: "In-Store Commerce",
  oms: "Order Management",
  pos: "Omni POS",
  ai: "AI for Commerce",
  inventory: "Inventory Management",
  global: "Global Commerce",
  other: "Other",
};

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    interest: "",
    message: "",
  });
  const [error, setError] = useState<string | null>(null);

  const submitMutation = trpc.demoRequest.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Thank you! We'll be in touch within 24 hours.");
    },
    onError: (e) => {
      setError(e.message);
      toast.error("Something went wrong. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Build message with area of interest included
    const interestLabel = form.interest ? INTEREST_OPTIONS[form.interest] || form.interest : "";
    const messageParts: string[] = [];
    if (interestLabel) messageParts.push(`Area of Interest: ${interestLabel}`);
    if (form.message) messageParts.push(form.message);

    submitMutation.mutate({
      name: `${form.firstName} ${form.lastName}`.trim(),
      email: form.email,
      company: form.company,
      phone: form.phone || undefined,
      message: messageParts.join("\n\n") || undefined,
      source: "contact-page",
    });
  };

  return (
    <SiteLayout>
      <section className="relative overflow-hidden relative bg-[#F1F3FE] py-16 md:py-20">
      {/* Hero image background */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-contact-us-v2-anSHKKEpoYvMNxucfhttdm.webp)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,15,40,0.85) 0%, rgba(10,15,40,0.6) 38%, rgba(10,15,40,0.3) 60%, rgba(10,15,40,0.05) 100%)" }}
        aria-hidden="true"
      />
        <div className="container text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/20 mb-6">
            Get in Touch
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Let's Transform Your Commerce
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Whether you're looking for a demo, have questions about our platform, or want to discuss a partnership, we're here to help.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Contact Information</h2>
                <p className="text-muted-foreground text-sm">Reach out to us through any of these channels. Our team typically responds within 24 hours.</p>
              </div>

              <Card className="border-border/50">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">Office</h3>
                    <p className="text-sm text-muted-foreground">Fynd, WeWork Vijay Diamond,<br />Cross Rd B, M.I.D.C, Ajit Nagar,<br />Kondivita, Andheri East,<br />Mumbai, Maharashtra 400093</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">Live Chat</h3>
                    <p className="text-sm text-muted-foreground">Available Mon-Fri, 9AM-6PM IST</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-border/50">
                <CardContent className="p-6 md:p-8">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">Thank You!</h3>
                      <p className="text-muted-foreground mb-6">We've received your message and will get back to you within 24 hours.</p>
                      <Button onClick={() => { setSubmitted(false); setForm({ firstName: "", lastName: "", email: "", phone: "", company: "", interest: "", message: "" }); setAgreedToTerms(false); }} variant="outline">
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <h3 className="text-lg font-semibold text-foreground mb-2">Request a Demo</h3>
                      <p className="text-sm text-muted-foreground mb-4">Fill out the form below and our team will reach out to schedule a personalized demo.</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input id="firstName" placeholder="John" required value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input id="lastName" placeholder="Doe" required value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">Work Email *</Label>
                          <Input id="email" type="email" placeholder="john@company.com" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input id="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="company">Company Name *</Label>
                          <Input id="company" placeholder="Your Company" required value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="interest">Area of Interest</Label>
                          <Select value={form.interest} onValueChange={v => setForm(f => ({ ...f, interest: v }))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select an area" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ecommerce">eCommerce Platform</SelectItem>
                              <SelectItem value="instore">In-Store Commerce</SelectItem>
                              <SelectItem value="oms">Order Management</SelectItem>
                              <SelectItem value="pos">Omni POS</SelectItem>
                              <SelectItem value="ai">AI for Commerce</SelectItem>
                              <SelectItem value="inventory">Inventory Management</SelectItem>
                              <SelectItem value="global">Global Commerce</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" placeholder="Tell us about your requirements..." rows={4} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
                      </div>
                      <div className="rounded-lg border border-[#0057FF]/20 bg-[#EEF0FF] px-4 py-3 text-sm text-[#0057FF] font-medium">
                        For pricing information tailored to your business, please submit this form and a member of our team will be in touch.
                      </div>

                      {error && (
                        <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
                      )}

                      {/* T&C checkbox — required per spec */}
                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          required
                          checked={agreedToTerms}
                          onChange={e => setAgreedToTerms(e.target.checked)}
                          className="mt-0.5 shrink-0 w-4 h-4 rounded border-gray-300 accent-[#0057FF] cursor-pointer"
                        />
                        <span className="text-xs text-muted-foreground leading-relaxed">
                          I agree to the{' '}
                          <a href="/terms" className="text-[#0057FF] underline hover:no-underline">Terms &amp; Conditions</a>
                          {' '}and{' '}
                          <a href="/privacy" className="text-[#0057FF] underline hover:no-underline">Privacy Policy</a>
                        </span>
                      </label>
                      <Button type="submit" disabled={!agreedToTerms || submitMutation.isPending} className="w-full bg-[#0057FF] hover:bg-[#0041CC] text-white gap-2 h-11 disabled:opacity-50 disabled:cursor-not-allowed">
                        {submitMutation.isPending ? (
                          <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                        ) : (
                          <>Submit Request <ArrowRight className="w-4 h-4" /></>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

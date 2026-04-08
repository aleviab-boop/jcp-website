import { useState } from "react";
import SiteLayout from "@/components/SiteLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Thank you! We'll be in touch within 24 hours.");
  };

  return (
    <SiteLayout>
      <section className="relative overflow-hidden relative bg-white py-16 md:py-20">
      {/* Hero image background */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-contact-us-dQaABvVLNb2demtxxJdEe3_10196484.webp)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,15,40,0.97) 0%, rgba(10,15,40,0.88) 38%, rgba(10,15,40,0.55) 60%, rgba(10,15,40,0.15) 100%)" }}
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
                  <div className="w-10 h-10 rounded-lg bg-[#3635F1]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#3635F1]" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">Email</h3>
                    <p className="text-sm text-muted-foreground">contact@jiocommerce.io</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#6464FF]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#6464FF]" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">Phone</h3>
                    <p className="text-sm text-muted-foreground">+91 22 6200 0000</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">Office</h3>
                    <p className="text-sm text-muted-foreground">Shopsense Retail Technologies<br />Mumbai, Maharashtra, India</p>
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
                      <Button onClick={() => setSubmitted(false)} variant="outline">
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
                          <Input id="firstName" placeholder="John" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input id="lastName" placeholder="Doe" required />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">Work Email *</Label>
                          <Input id="email" type="email" placeholder="john@company.com" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="company">Company Name *</Label>
                          <Input id="company" placeholder="Your Company" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="interest">Area of Interest</Label>
                          <Select>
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
                        <Textarea id="message" placeholder="Tell us about your requirements..." rows={4} />
                      </div>
                      <div className="rounded-lg border border-[#3635F1]/20 bg-[#EEF0FF] px-4 py-3 text-sm text-[#3635F1] font-medium">
                        For pricing information tailored to your business, please submit this form and a member of our team will be in touch.
                      </div>
                      {/* T&C checkbox — required per spec */}
                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          required
                          checked={agreedToTerms}
                          onChange={e => setAgreedToTerms(e.target.checked)}
                          className="mt-0.5 shrink-0 w-4 h-4 rounded border-gray-300 accent-[#3635F1] cursor-pointer"
                        />
                        <span className="text-xs text-muted-foreground leading-relaxed">
                          I agree to the{' '}
                          <a href="/terms" className="text-[#3635F1] underline hover:no-underline">Terms &amp; Conditions</a>
                          {' '}and{' '}
                          <a href="/privacy" className="text-[#3635F1] underline hover:no-underline">Privacy Policy</a>
                        </span>
                      </label>
                      <Button type="submit" disabled={!agreedToTerms} className="w-full bg-[#3635F1] hover:bg-[#2A29C0] text-white gap-2 h-11 disabled:opacity-50 disabled:cursor-not-allowed">
                        Submit Request <ArrowRight className="w-4 h-4" />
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

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  ShieldCheck,
} from "lucide-react";
import { sounds } from "@/utils/soundEffects";

interface ContactProps {
  initialService?: string;
  initialPlan?: string;
}

export default function Contact({
  initialService = "Website Development",
  initialPlan = "",
}: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: initialService,
    message: initialPlan ? `Inquiring about ${initialPlan}. ` : "",
  });

  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const waText = [
      "Hi Techlifa Technologies! I just submitted an enquiry on your website:",
      "",
      `• Name: ${formData.name.trim()}`,
      `• Phone / WhatsApp: ${formData.phone.trim()}`,
      formData.email.trim() ? `• Email: ${formData.email.trim()}` : null,
      `• Requirement: ${formData.service}`,
      formData.message.trim() ? `• Details: ${formData.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/919580849709?text=${encodeURIComponent(waText)}`;

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "Contact Section Enquiry -> WhatsApp",
        }),
      });
    } catch (err) {
      console.error("Lead submission error:", err);
    } finally {
      setLoading(false);
      setSubmittedWaUrl(waUrl);
      sounds.playSuccess();
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Animated Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/[0.08]"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#00F0FF] mb-3.5">
              <span className="w-5 h-[1px] bg-[#00F0FF]" />
              <span>09 // Send Enquiry</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] leading-[1.05]">
              Start your{" "}
              <span className="text-champagne-gradient">next flagship.</span>
            </h2>
          </div>

          <p className="text-sm text-[#A4A6BA] leading-relaxed max-w-md">
            Fill out this quick enquiry form and your details will open directly in WhatsApp with our lead architect.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          {/* Left 5 Cols: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F3EE]">
                Direct access to senior engineers.
              </h3>
              <p className="text-sm text-[#A4A6BA] leading-relaxed">
                No long waiting times or sales reps—submit your enquiry and chat directly with us on WhatsApp.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href="https://wa.me/919580849709?text=Hi%20Techlifa%20Technologies,%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl studio-surface hover:border-[#00F0FF]/45 transition-colors flex items-center gap-4 group"
                >
                  <div className="p-3 rounded-xl bg-[#030307] border border-white/[0.08] text-[#00F0FF] shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#6B6B82]">Direct WhatsApp</div>
                    <div className="text-sm font-semibold text-[#F5F3EE] group-hover:text-[#00F0FF] transition-colors">
                      +91 95808 49709
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:techlifatechnologiesint@gmail.com"
                  className="p-4 rounded-2xl studio-surface hover:border-[#7C5CFF]/45 transition-colors flex items-center gap-4 group"
                >
                  <div className="p-3 rounded-xl bg-[#030307] border border-white/[0.08] text-[#A28BFF] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#6B6B82]">Official Email</div>
                    <div className="text-sm font-semibold text-[#F5F3EE] group-hover:text-[#A28BFF] transition-colors break-all">
                      techlifatechnologiesint@gmail.com
                    </div>
                  </div>
                </a>

                <div className="p-4 rounded-2xl studio-surface flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#030307] border border-white/[0.08] text-[#E2C792] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#6B6B82]">Engineering HQ</div>
                    <div className="text-sm font-semibold text-[#F5F3EE]">
                      Mumbai &amp; Pan-India Remote
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-white/[0.08] flex items-center gap-2.5">
              {[
                { name: "GitHub", icon: Github, href: "https://github.com/shuklaji-coder" },
                { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/rohan-shukla-0b8889321/" },
                { name: "Twitter/X", icon: Twitter, href: "https://twitter.com" },
                { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
              ].map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#090912] border border-white/[0.08] text-[#A4A6BA] hover:text-[#F5F3EE] hover:border-[#7C5CFF]/50 transition-colors"
                  aria-label={s.name}
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Right 7 Cols: Simple Enquiry Form -> WhatsApp */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10">
              {submittedWaUrl ? (
                <div className="py-10 flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-full bg-[#7C5CFF]/15 border border-[#7C5CFF]/50 flex items-center justify-center text-[#A28BFF] mb-5">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#F5F3EE] mb-2">
                    Enquiry Submitted!
                  </h3>
                  <p className="text-sm text-[#A4A6BA] max-w-md mb-7">
                    Your details are ready on WhatsApp. If WhatsApp didn&apos;t open automatically, click below:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="violet-glow-btn px-6 py-3.5 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedWaUrl(null);
                        setFormData({
                          name: "",
                          phone: "",
                          email: "",
                          service: "Website Development",
                          message: "",
                        });
                      }}
                      className="px-6 py-3.5 rounded-xl bg-[#030307] border border-white/[0.1] text-xs font-heading uppercase tracking-wider font-semibold text-[#F5F3EE] cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-[#A4A6BA] mb-1.5 uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] placeholder-[#6B6B82] focus:outline-none focus:border-[#7C5CFF] text-sm transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-[#A4A6BA] mb-1.5 uppercase tracking-wider">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] placeholder-[#6B6B82] focus:outline-none focus:border-[#7C5CFF] text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-[#A4A6BA] mb-1.5 uppercase tracking-wider">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. rahul@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] placeholder-[#6B6B82] focus:outline-none focus:border-[#7C5CFF] text-sm transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-[#A4A6BA] mb-1.5 uppercase tracking-wider">
                        Service Required *
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] focus:outline-none focus:border-[#7C5CFF] text-sm transition-colors"
                      >
                        <option value="Website Development">Website Development</option>
                        <option value="E-commerce Development">E-commerce Development</option>
                        <option value="Custom Web Apps">Custom Web Apps / SaaS</option>
                        <option value="Android and iOS App Development">Android &amp; iOS App Development</option>
                        <option value="UI/UX Design">UI/UX &amp; Product Design</option>
                        <option value="Maintenance and Support">Maintenance and Support</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-[#A4A6BA] mb-1.5 uppercase tracking-wider">
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Share briefly what you want to build..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] placeholder-[#6B6B82] focus:outline-none focus:border-[#7C5CFF] text-sm transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full violet-glow-btn btn-shimmer py-4 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Submitting Details...</span>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4" />
                        <span>Submit &amp; Continue on WhatsApp</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-[#6B6B82]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E2C792]" />
                    <span>Details go directly to our WhatsApp</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import { X, MessageSquare, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { sounds } from "@/utils/soundEffects";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetService?: string;
  presetPlan?: string;
}

const SERVICE_OPTIONS = [
  "Website Development",
  "E-Commerce Store",
  "Android & iOS Mobile App",
  "Custom Web App / SaaS",
  "UI/UX & 3D Web Design",
  "Maintenance & Support",
];

export default function QuoteModal({
  isOpen,
  onClose,
  presetService = "",
  presetPlan = "",
}: QuoteModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Website Development");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (presetService) {
      setService(presetService);
    } else if (presetPlan) {
      setService(presetPlan);
    } else {
      setService("Website Development");
    }
  }, [presetService, presetPlan, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      setSubmittedWaUrl(null);
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const buildWhatsAppUrl = () => {
    const text = [
      "Hi Techlifa Technologies! I just submitted an enquiry on your website:",
      "",
      `• Name: ${name.trim()}`,
      `• Phone / WhatsApp: ${phone.trim()}`,
      email.trim() ? `• Email: ${email.trim()}` : null,
      `• Requirement: ${service}`,
      message.trim() ? `• Details: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/919580849709?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const waUrl = buildWhatsAppUrl();

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email: email || "Not provided",
          service,
          message,
          source: "Simple Enquiry Modal -> WhatsApp",
        }),
      });
    } catch (err) {
      console.error("Enquiry submit error:", err);
    } finally {
      setLoading(false);
      setSubmittedWaUrl(waUrl);
      sounds.playSuccess();
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  const isCustomService = service && !SERVICE_OPTIONS.includes(service);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-[#090912] border border-white/[0.1] shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            <div className="absolute top-0 inset-x-10 h-[2px] bg-gradient-to-r from-transparent via-[#7C5CFF] to-transparent" />

            {/* Header */}
            <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Logo size="sm" showText={false} glow={false} />
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#F5F3EE]">
                    Send Enquiry
                  </h3>
                  <p className="text-xs text-[#A4A6BA]">
                    Fill your details below to connect directly on WhatsApp.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-[#030307] border border-white/[0.08] text-[#A4A6BA] hover:text-[#F5F3EE] transition-colors cursor-pointer"
                aria-label="Close enquiry form"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              {submittedWaUrl ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6 text-center space-y-5"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#7C5CFF]/15 border border-[#7C5CFF]/50 flex items-center justify-center text-[#A28BFF]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div>
                    <h4 className="font-heading text-xl font-bold text-[#F5F3EE] mb-1.5">
                      Details Submitted
                    </h4>
                    <p className="text-sm text-[#A4A6BA]">
                      Opening WhatsApp with your project details. Agar automatically nahi khula toh niche button click karein:
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="violet-glow-btn flex-1 py-3.5 px-5 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Open WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="py-3.5 px-5 rounded-xl bg-[#030307] border border-white/[0.1] text-xs font-heading uppercase tracking-wider font-semibold text-[#F5F3EE] cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A4A6BA] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] placeholder-[#6B6B82] focus:outline-none focus:border-[#7C5CFF] text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A4A6BA] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] placeholder-[#6B6B82] focus:outline-none focus:border-[#7C5CFF] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A4A6BA] mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] placeholder-[#6B6B82] focus:outline-none focus:border-[#7C5CFF] text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A4A6BA] mb-1.5">
                      What do you want to build? *
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] focus:outline-none focus:border-[#7C5CFF] text-sm"
                    >
                      {isCustomService && <option value={service}>{service}</option>}
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A4A6BA] mb-1.5">
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tell us briefly what you need (e.g. business website, app, e-commerce)..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] placeholder-[#6B6B82] focus:outline-none focus:border-[#7C5CFF] text-sm resize-none"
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

                  <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-[#6B6B82] pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E2C792]" />
                    <span>Direct WhatsApp reply within minutes</span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { ArrowRight, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import BorderBeam from "./animations/BorderBeam";
import MagneticButton from "./animations/MagneticButton";

interface CtaBannerProps {
  onOpenQuoteModal: () => void;
}

export default function CtaBanner({ onOpenQuoteModal }: CtaBannerProps) {
  return (
    <section className="relative py-20 sm:py-28 border-t border-white/[0.08] overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid opacity-50 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] bg-[#7C5CFF] rounded-full blur-[160px] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card rounded-3xl p-8 sm:p-14 relative overflow-hidden"
        >
          <BorderBeam size={260} duration={8} colorFrom="#7C5CFF" colorTo="#00F0FF" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#030307] border border-white/[0.09] text-[#E2C792] text-[11px] font-mono tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
              <span>Q4 2026 Availability</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] leading-[1.06] mb-5">
              Ready to ship something{" "}
              <span className="text-violet-gradient">unforgettable?</span>
            </h2>

            <p className="text-sm sm:text-base text-[#A4A6BA] max-w-xl mx-auto mb-9 leading-relaxed">
              Partner directly with Techlifa Technologies for high-speed websites, custom SaaS products, and Play Store mobile applications.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <MagneticButton strength={0.18} className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onOpenQuoteModal}
                  className="violet-glow-btn btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white cursor-pointer"
                >
                  <span>Send Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </MagneticButton>

              <MagneticButton strength={0.18} className="w-full sm:w-auto">
                <a
                  href="https://wa.me/919580849709?text=Hello%20Techlifa%20Technologies,%20I%20am%20interested%20in%20building%20a%20project%20with%20your%20team."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-[#F5F3EE] bg-[#030307] hover:bg-[#10101D] border border-white/[0.1] hover:border-[#00F0FF]/45 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#00F0FF]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

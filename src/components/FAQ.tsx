"use client";

import { useState } from "react";
import { faqData, FaqItem } from "@/data/agencyData";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-28 border-t border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start mb-12 pb-8 border-b border-white/[0.08]"
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#A28BFF] mb-3.5">
            <span className="w-5 h-[1px] bg-[#A28BFF]" />
            <span>08 // Frequently Asked Questions</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] mb-3">
            Studio <span className="text-violet-gradient">clarifications.</span>
          </h2>

          <p className="text-sm text-[#A4A6BA]">
            Timelines, milestone billing, Play Store builds, and full source-code ownership.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqData.map((item: FaqItem, idx: number) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`rounded-2xl transition-colors border ${
                  isOpen
                    ? "bg-[#10101D] border-[#7C5CFF]/45"
                    : "bg-[#090912] border-white/[0.07] hover:border-white/[0.15]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#E2C792] px-2.5 py-1 rounded-md bg-[#030307] border border-white/[0.08] shrink-0">
                      {item.category}
                    </span>
                    <span className="font-heading text-base font-semibold text-[#F5F3EE]">
                      {item.question}
                    </span>
                  </div>

                  <div
                    className={`p-2 rounded-xl border border-white/[0.08] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-[#7C5CFF] text-white border-[#7C5CFF]" : "bg-[#030307] text-[#A4A6BA]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-6 pt-1 text-sm text-[#A4A6BA] leading-relaxed border-t border-white/[0.06]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

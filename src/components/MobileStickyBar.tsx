"use client";

import { MessageSquare, ArrowUpRight } from "lucide-react";
import { sounds } from "@/utils/soundEffects";

interface MobileStickyBarProps {
  onOpenQuoteModal: () => void;
}

export default function MobileStickyBar({ onOpenQuoteModal }: MobileStickyBarProps) {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#07070F]/95 backdrop-blur-xl border-t border-white/[0.08] px-3 pt-2.5 pb-[calc(0.6rem+env(safe-area-inset-bottom,0px))]">
      <div className="flex items-center gap-2.5 max-w-md mx-auto">
        <a
          href="https://wa.me/919580849709?text=Hi%20Techlifa%20Technologies!%20I%20am%20on%20your%20website%20and%20want%20to%20discuss%20a%20project%20kickoff."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            try {
              sounds.playClick();
            } catch {}
          }}
          className="flex-1 py-3 px-3 rounded-xl bg-[#090912] border border-white/[0.12] text-[#F5F3EE] flex items-center justify-center gap-2 font-heading text-xs uppercase tracking-wider font-semibold cursor-pointer"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] shrink-0" />
          <MessageSquare className="w-3.5 h-3.5 text-[#A28BFF] shrink-0" />
          <span className="truncate">WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => {
            try {
              sounds.playClick();
            } catch {}
            onOpenQuoteModal();
          }}
          className="flex-1 py-3 px-3 rounded-xl violet-glow-btn text-white flex items-center justify-center gap-1.5 font-heading text-xs uppercase tracking-wider font-semibold cursor-pointer"
        >
          <span className="truncate">Send Enquiry</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>
    </div>
  );
}

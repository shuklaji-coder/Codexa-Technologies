"use client";

import { MessageSquare } from "lucide-react";
import { useState } from "react";

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);

  return (
    <aside
      aria-label="Quick contact"
      className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#090912]/95 border border-white/[0.1] text-[#F5F3EE] text-xs font-mono shadow-xl transition-all duration-200 backdrop-blur-md ${
          hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
        <span>Chat on WhatsApp</span>
      </div>

      <a
        href="https://wa.me/919580849709?text=Hello%20Techlifa%20Technologies,%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Techlifa Technologies on WhatsApp"
        className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-[#090912]/95 hover:bg-[#10101D] text-[#F5F3EE] border border-[#7C5CFF]/45 hover:border-[#00F0FF]/60 shadow-[0_12px_30px_rgba(0,0,0,0.75)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer backdrop-blur-md"
      >
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00F0FF] border-2 border-[#030307]" />
        <MessageSquare className="w-5 h-5 text-[#A28BFF]" />
      </a>
    </aside>
  );
}

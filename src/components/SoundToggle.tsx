"use client";

import { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { sounds } from "@/utils/soundEffects";

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setEnabled(sounds.enabled);
  }, []);

  const toggleSound = () => {
    const nextState = !enabled;
    setEnabled(nextState);
    sounds.setEnabled(nextState);
  };

  return (
    <div className="hidden md:block fixed bottom-6 left-6 z-40 select-none">
      <button
        type="button"
        onClick={toggleSound}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#090912]/95 hover:bg-[#10101D] border border-white/[0.09] hover:border-[#7C5CFF]/45 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.65)] text-[11px] font-mono transition-colors cursor-pointer"
        aria-label="Toggle Sound Effects"
        title="Toggle UI Sound Effects"
      >
        {enabled ? (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
            <Volume2 className="w-3.5 h-3.5 text-[#A28BFF]" />
            <span className="text-[#F5F3EE]">FX: ON</span>
          </>
        ) : (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-[#6B6B82]" />
            <VolumeX className="w-3.5 h-3.5 text-[#6B6B82]" />
            <span className="text-[#6B6B82]">FX: OFF</span>
          </>
        )}
      </button>
    </div>
  );
}

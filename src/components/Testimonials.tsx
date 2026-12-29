"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { TestimonialItem, testimonialsData } from "@/data/agencyData";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  ShieldCheck,
  CheckCircle2,
  Plus,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { sounds } from "@/utils/soundEffects";
import ReviewModal from "@/components/ReviewModal";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(testimonialsData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(16);
  const [showControls, setShowControls] = useState(false);

  const prev = () => {
    if (testimonials.length === 0) return;
    sounds.playClick();
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? testimonials.length - 1 : prevIdx - 1));
  };

  const next = () => {
    if (testimonials.length === 0) return;
    sounds.playClick();
    setCurrentIndex((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1));
  };

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const current = testimonials[currentIndex] || testimonials[0] || null;

  const togglePlay = () => {
    if (!videoRef.current) return;
    sounds.playClick();
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current.play();
            setIsPlaying(true);
          }
        });
    }
  };

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!videoRef.current) return;
    sounds.playClick();
    const newMuted = !isMuted;
    videoRef.current.muted = newMuted;
    setIsMuted(newMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) videoRef.current.currentTime = time;
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoContainerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      videoContainerRef.current.requestFullscreen().catch(() => {});
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 border-t border-white/[0.08]">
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
              <span>07 // Client Endorsements</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#F5F3EE] leading-[1.05]">
              Trusted by founders{" "}
              <span className="text-violet-gradient">who ship.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              setIsReviewModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#090912] hover:bg-[#10101D] border border-white/[0.1] hover:border-[#7C5CFF]/50 text-[#F5F3EE] font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer self-start lg:self-auto"
          >
            <Plus className="w-3.5 h-3.5 text-[#A28BFF]" />
            <span>Submit a Review</span>
          </button>
        </motion.div>

        {/* 12-Col Grid: Video Review (5 cols) + Authentic Feedback Portal (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          <div className="lg:col-span-5">
            <div className="glass-card rounded-3xl p-5 sm:p-6 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/[0.07]">
                  <span className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider text-[#00F0FF]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
                    <span>Client Video Review</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#6B6B82]">Verified Recording</span>
                </div>

                <div
                  ref={videoContainerRef}
                  onMouseEnter={() => setShowControls(true)}
                  onMouseLeave={() => setShowControls(false)}
                  onClick={togglePlay}
                  className="relative rounded-2xl overflow-hidden bg-[#030307] border border-white/[0.08] cursor-pointer group aspect-[9/13] sm:aspect-[4/3] lg:aspect-[9/13] max-h-[440px] w-full flex items-center justify-center select-none"
                >
                  <video
                    ref={videoRef}
                    src="/client-review.mp4"
                    playsInline
                    preload="metadata"
                    loop
                    muted={isMuted}
                    onTimeUpdate={() => videoRef.current && setCurrentTime(videoRef.current.currentTime)}
                    onLoadedMetadata={() =>
                      videoRef.current?.duration && setDuration(videoRef.current.duration)
                    }
                    onEnded={() => setIsPlaying(false)}
                    className="w-full h-full object-cover"
                  />

                  {!isPlaying && <div className="absolute inset-0 bg-black/40" />}

                  <div
                    className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-200 ${
                      isPlaying && !showControls ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <div className="w-14 h-14 rounded-full bg-[#7C5CFF] text-white flex items-center justify-center shadow-[0_12px_30px_rgba(124,92,255,0.6)]">
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={toggleMute}
                    className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-full bg-[#030307]/85 border border-white/15 text-[#F5F3EE] text-[11px] font-mono flex items-center gap-1.5 backdrop-blur-md cursor-pointer"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-[#A4A6BA]" />
                        <span>Unmute</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-[#00F0FF]" />
                        <span>Sound ON</span>
                      </>
                    )}
                  </button>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col gap-2 transition-opacity ${
                      showControls || !isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <input
                      type="range"
                      min={0}
                      max={duration || 16}
                      step={0.1}
                      value={currentTime}
                      onChange={handleSeek}
                      className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#7C5CFF]"
                    />
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#A4A6BA]">
                      <span>
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        className="hover:text-[#F5F3EE]"
                        aria-label="Fullscreen"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.07]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1 text-[#E2C792]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#E2C792]" />
                    ))}
                    <span className="text-xs font-mono font-bold text-[#F5F3EE] ml-1.5">5.0</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-mono text-[#00F0FF]">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Partner</span>
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#A4A6BA] leading-relaxed">
                  &ldquo;Direct feedback from our client partner on sprint velocity, engineering quality, and shipping a production flagship.&rdquo;
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-10 h-full flex flex-col justify-between">
              {current ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <div className="flex items-center gap-1 text-[#E2C792]">
                          {[...Array(current.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-[#E2C792]" />
                          ))}
                        </div>
                        <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#030307] border border-white/[0.08] text-[#A28BFF]">
                          {current.projectType}
                        </span>
                      </div>

                      <blockquote className="font-heading text-xl sm:text-2xl text-[#F5F3EE] font-medium leading-relaxed mb-8">
                        &ldquo;{current.content}&rdquo;
                      </blockquote>

                      <div className="flex items-center gap-4 pt-6 border-t border-white/[0.08]">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#7C5CFF]/40 shrink-0">
                          <Image src={current.avatar} alt={current.name} fill className="object-cover" />
                        </div>
                        <div>
                          <h4 className="font-heading text-base font-bold text-[#F5F3EE]">{current.name}</h4>
                          <p className="text-xs text-[#A28BFF]">{current.role}</p>
                          <p className="text-[11px] font-mono text-[#6B6B82]">{current.company}</p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div className="pt-6 mt-6 border-t border-white/[0.07] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {testimonials.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentIndex(idx)}
                          className={`h-1.5 rounded-full transition-all ${
                            currentIndex === idx ? "w-7 bg-[#7C5CFF]" : "w-2 bg-white/20"
                          }`}
                          aria-label={`Testimonial ${idx + 1}`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={prev}
                        className="p-2.5 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] cursor-pointer"
                        aria-label="Previous"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        className="p-2.5 rounded-xl bg-[#030307] border border-white/[0.09] text-[#F5F3EE] cursor-pointer"
                        aria-label="Next"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col justify-between h-full space-y-8">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#030307] border border-white/[0.09] text-[#E2C792] text-[11px] font-mono uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Zero Fake Reviews Policy</span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F3EE] leading-tight">
                      100% Authentic Video &amp; Partner Feedback Only.
                    </h3>

                    <p className="text-sm sm:text-base text-[#A4A6BA] leading-relaxed">
                      We never publish fabricated testimonials or stock avatars. Watch our real client recording, inspect our live production builds (<strong className="text-[#F5F3EE]">MITS Sadhana</strong>, <strong className="text-[#F5F3EE]">Flora Interiors Hub</strong>, <strong className="text-[#F5F3EE]">Cafewala</strong>), or share your own build review below.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setIsReviewModalOpen(true);
                      }}
                      className="violet-glow-btn btn-shimmer px-6 py-3.5 rounded-xl font-heading text-xs uppercase tracking-wider font-semibold text-white inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Submit Verified Client Review</span>
                    </button>

                    <div className="grid grid-cols-3 gap-3 pt-5 border-t border-white/[0.07]">
                      <div className="p-3.5 rounded-xl bg-[#030307] border border-white/[0.06]">
                        <div className="font-heading font-bold text-[#E2C792] text-sm sm:text-base">100%</div>
                        <div className="text-[10px] font-mono text-[#A4A6BA] mt-0.5">Code Handover</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#030307] border border-white/[0.06]">
                        <div className="font-heading font-bold text-[#00F0FF] text-sm sm:text-base">&lt;450ms</div>
                        <div className="text-[10px] font-mono text-[#A4A6BA] mt-0.5">Page Load Speed</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#030307] border border-white/[0.06]">
                        <div className="font-heading font-bold text-[#A28BFF] text-sm sm:text-base">Live Apps</div>
                        <div className="text-[10px] font-mono text-[#A4A6BA] mt-0.5">Play Store Ready</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onReviewAdded={(newReview) => {
          setTestimonials((prevList) => [newReview, ...prevList]);
          setCurrentIndex(0);
        }}
      />
    </section>
  );
}

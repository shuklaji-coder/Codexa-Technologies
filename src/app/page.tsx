"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import AppShowcase from "@/components/AppShowcase";
import Services from "@/components/Services";
import Process from "@/components/Process";
import FounderSpotlight from "@/components/FounderSpotlight";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CtaBanner from "@/components/CtaBanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import QuoteModal from "@/components/QuoteModal";
import SoundToggle from "@/components/SoundToggle";
import MobileStickyBar from "@/components/MobileStickyBar";
import ScrollProgressLaser from "@/components/animations/ScrollProgressLaser";
import AmbientAura from "@/components/animations/AmbientAura";

export default function Home() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedPlan, setSelectedPlan] = useState<string>("");

  const handleOpenQuoteModal = () => {
    setSelectedService("");
    setSelectedPlan("");
    setQuoteModalOpen(true);
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    setSelectedPlan("");
    setQuoteModalOpen(true);
  };

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    setQuoteModalOpen(true);
  };

  const handleSelectProject = (projectTitle: string) => {
    setSelectedService(`Project Build: ${projectTitle}`);
    setQuoteModalOpen(true);
  };

  return (
    <main className="relative min-h-screen bg-[#030307] text-[#F5F3EE] selection:bg-[#7C5CFF] selection:text-white w-full max-w-[100vw] overflow-x-clip pb-16 md:pb-0">
      {/* Subtle Analog Film Grain */}
      <div className="studio-grain" aria-hidden="true" />

      {/* Interactive Pointer-Following Ambient Aura */}
      <AmbientAura />

      {/* Top Scroll Progress Laser */}
      <ScrollProgressLaser />

      {/* 1. Sticky Architectural Navbar */}
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* 2. Editorial Hero + Focused 3D Stage */}
      <Hero onOpenQuoteModal={handleOpenQuoteModal} />

      {/* 3. Selected Works (Flagship Case Showcase) */}
      <Portfolio onSelectProject={handleSelectProject} />

      {/* 4. Mobile App Ecosystem (Google Play Store Suite) */}
      <AppShowcase onOpenQuoteModal={handleOpenQuoteModal} />

      {/* 5. Capabilities, Studio Advantage & Engineering Stack Bento */}
      <Services onSelectService={handleSelectService} />

      {/* 6. Delivery Process & Founder Architect */}
      <Process />
      <FounderSpotlight />

      {/* 7. Pricing & Interactive Scope Estimator */}
      <Pricing onSelectPlan={handleSelectPlan} />

      {/* 8. Client Proof, FAQ & Conversion */}
      <Testimonials />
      <FAQ />
      <CtaBanner onOpenQuoteModal={handleOpenQuoteModal} />
      <Contact initialService={selectedService} initialPlan={selectedPlan} />

      {/* 9. Architectural Footer */}
      <Footer />

      {/* Edge Utilities */}
      <FloatingWhatsApp />
      <SoundToggle />
      <MobileStickyBar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Interactive Quote Wizard Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        presetService={selectedService}
        presetPlan={selectedPlan}
      />
    </main>
  );
}

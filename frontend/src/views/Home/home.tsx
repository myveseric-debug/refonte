import { useState, useEffect } from "react";
import HeroCarousel from "../components/home/slide";
import QuickServices from "../components/home/QuickServices";
import AboutSection from "../components/home/AboutSection";
import NewsSection from "../components/home/NewsSection";
import NewsletterSection from "../components/home/NewsletterSection";
import MarketingPopup from "../components/actualite/pubmodal"; // Nouvel import

import ContactBanner from "../components/partials/ContactBanner";
import Modal from "../components/partials/Modal";
import SpontaneousApplication from "../components/carriere/CandidatureSpontane";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
    // --- LOGIQUE D'EXPERT : AFFICHAGE UNIQUE ---
    const adShown = sessionStorage.getItem("bange_ad_shown");
    
    if (!adShown) {
      // On déclenche la pub 2.5 secondes après l'arrivée (le loader fait ~1.2s)
      const timer = setTimeout(() => {
        setShowAd(true);
        sessionStorage.setItem("bange_ad_shown", "true");
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F8FAFC]">
      
      <main className="grow pt-16 lg:pt-24">
        <HeroCarousel />
        <QuickServices />
        <AboutSection />
        <NewsSection />
        <NewsletterSection />
      </main>

      {/* --- PUBLICITÉ MARKETING --- */}
      <MarketingPopup isOpen={showAd} onClose={() => setShowAd(false)} />

      <ContactBanner onOpenModal={() => setIsModalOpen(true)} />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        maxWidth="max-w-4xl"
        title="Contact & Candidature"
      >
        <SpontaneousApplication onClose={() => setIsModalOpen(false)} />
      </Modal>

    </div>
  );
}
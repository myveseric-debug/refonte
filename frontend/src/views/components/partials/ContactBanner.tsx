import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Headset, ShieldCheck, PhoneCall, Mail, ChevronRight } from 'lucide-react';

interface ContactBannerProps {
  onOpenModal: () => void;
}

const HELP_MESSAGES = [
  { id: 1, text: "Besoin d'aide ?", highlight: "Parlez à un conseiller.", icon: Headset },
  { id: 2, text: "Une question ?", highlight: "Nos experts vous répondent 24h/7.", icon: MessageCircle },
  { id: 3, text: "Sécurité :", highlight: "Vos données sont protégées.", icon: ShieldCheck },
];

export default function ContactBanner({ onOpenModal }: ContactBannerProps) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // --- LOGIQUE DE DÉTECTION DU FOOTER ---
  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector('footer');
      if (!footer) return;
      const footerTop = footer.getBoundingClientRect().top;
      setIsVisible(footerTop > window.innerHeight);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextMessage = useCallback(() => {
    setIndex((prev) => (prev + 1) % HELP_MESSAGES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextMessage, 5000);
    return () => clearInterval(timer);
  }, [nextMessage, isPaused]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: 100, opacity: 0, x: "-50%" }}
          animate={{ y: 0, opacity: 1, x: "-50%" }}
          exit={{ y: 100, opacity: 0, x: "-50%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-6 left-1/2 z-140 w-[94%] md:w-full max-w-5xl pointer-events-none font-sans"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* 
              DÉGRADÉ BASÉ SUR TES VARIABLES : 
              Secondary-1 (Vert Médium) -> Secondary-2 (Vert Olive) -> Secondary-3 (Vert Lime)
          */}
          <div 
            className="backdrop-blur-xl border border-white/20 shadow-sm bg-green-900/50 rounded-xl p-2 md:pl-6 flex items-center justify-between gap-4 pointer-events-auto transition-all duration-500"
            
          >
            
            {/* --- SECTION GAUCHE : MESSAGE ANIMÉ --- */}
            <div className="flex items-center gap-3 overflow-hidden ml-2 md:ml-0">
              {/* Icône Soft UI Blanche */}
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[--primary-color] shrink-0 shadow-sm border border-white/20">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={HELP_MESSAGES[index].id}
                    initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.5, opacity: 0, rotate: 20 }}
                  >
                    {(() => {
                      const Icon = HELP_MESSAGES[index].icon;
                      return <Icon size={20} />;
                    })()}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex-1 overflow-hidden h-10 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p 
                    key={index}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="text-[11px] md:text-sm font-bold text-white leading-tight whitespace-nowrap"
                  >
                    <span className="opacity-80">{HELP_MESSAGES[index].text}</span> 
                    <span className="hidden sm:inline ml-1 font-black italic text-white">{HELP_MESSAGES[index].highlight}</span>
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* --- SECTION DROITE : ACTIONS (TEL, MAIL, MESSAGE) --- */}
            <div className="flex items-center gap-1.5 md:gap-3 pr-1 md:pr-2">
              
              {/* BOUTON TÉLÉPHONE */}
              <a 
                href="tel:+237233421212"
                className="w-10 h-10 md:w-12 md:h-12 bg-white/10  text-white hover:text-white rounded-full flex items-center justify-center transition-all duration-300 border border-white/10 shadow-lg active:scale-90"
                title="Appeler"
              >
                <PhoneCall size={18} />
              </a>

              {/* BOUTON EMAIL */}
              <a 
                href="mailto:contact@bangecmr.com"
                className="w-10 h-10 md:w-12 md:h-12 bg-white/10  text-white hover:text-[--primary-color] rounded-full flex items-center justify-center transition-all duration-300 border border-white/10 shadow-lg active:scale-90"
                title="Email"
              >
                <Mail size={18} />
              </a>

              {/* BOUTON PRINCIPAL (OUVERTURE MODALE) */}
              <button 
                onClick={onOpenModal}
                className="flex items-center gap-2 bg-white text-[--primary-color] px-4 md:px-7 py-3 md:py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-[--bg-light] transition-all shadow-xl active:scale-95 cursor-pointer group"
              >
                <span className="hidden md:inline">Laissez un message</span>
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
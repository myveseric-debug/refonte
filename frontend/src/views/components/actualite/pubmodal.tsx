import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { type MarketingAd } from '../../../data/users/marketing/pubdata';
import { pubService } from '../../../api/pub';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function MarketingPopup({ isOpen, onClose }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pubs, setPubs] = useState<MarketingAd[]>([]);
  const [loading, setLoading] = useState(true);
  const API_URL = "http://localhost:8000"; 
 
  useEffect(() => {
    pubService.getAll()
      .then(data => {
        const arrayData = Array.isArray(data) ? data : (data.pubs || data.data || []);
        const activePubs = arrayData.filter((p: MarketingAd) => 
          p.status && p.status.toLowerCase().trim() === 'actif'
        );

        setPubs(activePubs);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur de chargement des Pubs:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!isOpen || pubs.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % pubs.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, [isOpen, pubs.length]);

  const getImageUrl = (path: string) => {
    if (!path) return "/images/logo.png"; 
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

  const nextAd = () => setCurrentIndex((prev) => (prev + 1) % pubs.length);
  const prevAd = () => setCurrentIndex((prev) => (prev - 1 + pubs.length) % pubs.length);

  if (!isOpen || loading || pubs.length === 0) return null;
  
  const currentAd = pubs[currentIndex];
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-300 flex items-center justify-center p-4">
          
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-sm"
          />

          {/* CONTENEUR PRINCIPAL */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white w-full max-w-4xl rounded-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col md:flex-row overflow-hidden border border-white/20"
          >
            {/* BOUTON FERMER */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-50 w-10 h-10  text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-all shadow-lg cursor-pointer active:scale-90"
            >
              <X size={24} strokeWidth={3} />
            </button>

            {/* --- CONTENU ANIMÉ --- */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col md:flex-row w-full h-full"
              >
                {/* --- CÔTÉ GAUCHE  --- */}
                <div className="w-full md:w-[60%] p-8 md:p-14 flex flex-col justify-center space-y-6">
                  <h3 className="text-2xl md:text-3xl font-(--font-bange-main) text-(--primary-color) uppercase tracking-tight">
                    {currentAd.titre}
                  </h3>

                  <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium min-h-20">
                    {currentAd.description}
                  </p>

                  

                  {/* PAGINATION */}
                  <div className="flex justify-center md:justify-start gap-2 pt-4">
                    {pubs.map((_, i) => (
                      <div key={i} className={`h-2 rounded-full transition-all duration-400 ${i === currentIndex ? 'w-8 bg-(--primary-color)' : 'w-2 bg-gray-500'}`} />
                    ))}
                  </div>
                </div>

                {/* --- CÔTÉ DROIT  --- */}
                <div className="hidden md:block w-[40%] relative">
                  <div 
                    className="absolute inset-0 bg-gray-100"
                    style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)" }}
                  >
                    <img src={getImageUrl(currentAd.image)}  alt="" className="w-full h-full object-center " />
                    <div className="absolute top-6 right-6 w-20 opacity-80 ">
                       <img src="/images/logo.png" alt="Logo" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* FLÈCHES DE NAVIGATION MANUELLES */}
            <div className="absolute inset-y-0 left-0 flex items-center px-2 pointer-events-none">
                <button onClick={prevAd} className="p-2 bg-white/20 backdrop-blur-md text-gray-400 rounded-full pointer-events-auto hover:bg-white hover:text-(--primary-color) transition-all">
                  <ChevronLeft size={20}/>
                </button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none lg:hidden">
                <button onClick={nextAd} className="p-2 bg-white/20 backdrop-blur-md text-gray-400 rounded-full pointer-events-auto hover:bg-white transition-all">
                  <ChevronRight size={20}/>
                </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

import { useState , useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown,} from 'lucide-react'; 
import PageHero from '../components/partials/PageHero';
import {type FaqItem } from '../../data/users/home/faqData';
import { faqService } from '../../api/faq';
import { type HeroSlide } from '../../data/users/herodata'; 
import { bannerService } from '../../api/banner';
import Loader from '../components/partials/Loader'; 



export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const API_URL = "http://localhost:8000"; 
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

   const pageData = banners.find(b => 
      b.page.toLowerCase() === 'faq' && 
      b.type.toUpperCase() === 'STATIC' &&
      b.status.toLowerCase() === 'actif'
    );

  // 1. CHARGEMENT DES DONNÉES DEPUIS LE BACKEND
    useEffect(() => {
      bannerService.getAll()
        .then(data => {
          setBanners(data);
          setTimeout(() => setLoading(false), 1);
        })
        .catch(err => {
          console.error("Erreur chargement bannière contact:", err);
          setLoading(false);
        });
    }, []);

   // CHARGEMENT DES DONNÉES
  useEffect(() => {
    faqService.getAll()
      .then(data => {
        setFaqs(data);
      })
      .catch(err => {
        console.error("Erreur de chargement FAQ:", err);
      });
  }, []);

  // 3. GESTION DE L'IMAGE 
  const getImageUrl = (path: string) => {
    if (!path) return "/images/hero/default-contact.png"; 
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };
  
  return (
   <>
    <AnimatePresence mode="wait">
      {loading && <Loader key="loader" />}
    </AnimatePresence>
    
    <div className="w-full bg-[#F8FAFC] pb-24">
      <PageHero 
        title={pageData ? pageData.titre : "FAQ - Questions fréquentes"}
        subtitle={pageData ? pageData.soustitre : "LAISSEZ-NOUS UN MESSAGE"}
        description={pageData ? pageData.description : "Nos conseillers BANGE Bank Cameroun sont à votre écoute pour vous apporter des solutions sur mesure et un accompagnement de proximité."}
        currentPage="FAQ"
        backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/hero/"}
      />

      <div className="max-w-4xl mx-auto px-6">
        
        {/* EN-TÊTE */}
        <div className="text-center mb-16 mt-16 space-y-4">
          <p className="text-gray-500 font-medium italic">Retrouvez ici les réponses aux questions les plus courantes.</p>
          <div className="w-16 h-1 bg-[#862333] mx-auto rounded-full mt-6 opacity-80" />
        </div>

        {/* LISTE DES ACCORDÉONS */}
        <div className="space-y-6">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <motion.div 
                key={item.id} 
                className={`bg-white rounded-2xl border transition-all duration-500 ${
                  isOpen ? "border-(--primary-color) shadow-xl" : "border-gray-100 shadow-sm hover:border-gray-200"
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full flex justify-between items-center px-8 py-6 text-left cursor-pointer group"
                >
                  <span className={`font-bold text-sm md:text-base tracking-tight transition-colors duration-300 ${
                    isOpen ? "text-(--primary-color)" : "text-gray-700 group-hover:text-(--primary-color)"
                  }`}>
                    {item.question}
                  </span>
                  <div className={`transition-transform duration-500 ${isOpen ? "rotate-180 text-(--primary-color)" : "text-gray-400"}`}>
                    <ChevronDown size={20} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-8 text-gray-500 leading-relaxed text-sm md:text-base font-medium border-t border-gray-50 pt-6">
                        {item.reponse}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}

         
        </div>
      </div>
    </div>
   </>
  );
}
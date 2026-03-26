import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Info, Lock, CreditCard } from 'lucide-react';
import PageHero from '../components/partials/PageHero';
import { bannerService } from '../../api/banner';
import { carteService } from '../../api/carte'; 
import { type HeroSlide } from '../../data/users/herodata';
import Loader from '../components/partials/Loader';
import { type Carte } from '../../data/users/produit/cardsData';

export default function CardsPage() {
  const API_URL = "http://localhost:8000"; 
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [cards, setCards] = useState<Carte[]>([]); 
  const [activeTab, setActiveTab] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // Définition de la carte actuelle basée sur le tab actif
  const currentCard = cards.find(c => c.id === activeTab);

  useEffect(() => {
    Promise.all([
      bannerService.getAll(),
      carteService.getAll() 
    ])
      .then(([bannerData, cardsData]) => {
        setBanners(bannerData);
        const activeCards = cardsData.filter((c: Carte) => c.status === 'actif');
        setCards(activeCards);
        
        if (activeCards.length > 0) {
          setActiveTab(activeCards[0].id);
        }
        
        setTimeout(() => setLoading(false), 500);
      })
      .catch(err => {
        console.error("Erreur chargement données:", err);
        setLoading(false);
      });
  }, []);

  const pageData = banners.find(b => 
    b.page.toLowerCase() === 'carte' && 
    b.type.toUpperCase() === 'STATIC' &&
    b.status.toLowerCase() === 'actif'
  );

  const getImageUrl = (path: string) => {
    if (!path) return "/images/hero/default-contact.png"; 
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

  if(loading) return <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

  return (
    <div className="w-full bg-[#F8FAFC]">
      <PageHero 
        title={pageData ? pageData.titre : "Cartes Bancaires BANGE"}
        subtitle={pageData ? pageData.soustitre : "VOTRE ARGENT À PORTÉE DE MAIN"}
        description={pageData ? pageData.description : "Une gamme complète de cartes VISA et GIMAC pour vos paiements et retraits en toute sécurité."}
        currentPage="Cartes Bancaires"
        backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/hero/contact.png"}
      />

      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* --- GESTION SI AUCUNE CARTE --- */}
        {cards.length === 0 ? (
          <div className="w-full flex flex-col items-center justify-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
             <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-6">
                <CreditCard size={40} />
             </div>
             <h3 className="text-xl font-black text-gray-400 uppercase tracking-tighter italic" style={{ fontFamily: 'var(--font-bange-main)' }}>
                Aucune carte disponible
             </h3>
             <p className="text-gray-400 text-sm mt-2 font-medium">Revenez plus tard pour découvrir nos offres monétiques.</p>
          </div>
        ) : (
          /* --- DESIGN ORIGINAL SI DONNÉES PRÉSENTES --- */
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* --- SIDEBAR DYNAMIQUE --- */}
            <aside className="w-full lg:w-1/4">
              <div className="bg-white p-3 rounded-2xl shadow-soft border border-(--primary-color) sticky top-32">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-6 py-4">Gamme de cartes</p>
                <div className="space-y-1">
                  {cards.map((card) => {
                    return (
                      <button
                        key={card.id}
                        onClick={() => setActiveTab(card.id)}
                        className={`w-full flex items-center gap-4 px-6 py-5 rounded-2xl transition-all duration-500 group cursor-pointer ${
                          activeTab === card.id 
                          ? "bg-(--primary-color) text-white shadow-xl shadow-green-100" 
                          : "text-gray-500 hover:bg-green-50 hover:text-(--primary-color)"
                        }`}
                      >
                        <CreditCard size={20} className={activeTab === card.id ? "text-white" : "text-gray-300 group-hover:text-(--primary-color)"} />
                        <span className="font-bold text-sm md:text-lg tracking-tight">{card.nom}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* --- CONTENU DYNAMIQUE --- */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-12"
                >
                  {currentCard && (
                    <>
                      {/* Section Présentation */}
                      <div className="grid lg:grid-cols-2 gap-12 items-center bg-white p-8 md:p-16 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                        <div className="space-y-6 relative z-10">
                          <span className="bg-green-50 text-(--primary-color) px-4 py-1 rounded-md text-[10px] font-black uppercase tracking-widest border border-green-100 inline-block">
                            {currentCard.type_carte}
                          </span>
                          <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">
                            {currentCard.nom}
                          </h2>
                          <p className="text-gray-500 text-lg font-medium leading-relaxed">
                            {currentCard.description}
                          </p>
                        </div>

                        {/* CARTE VISUELLE  */}
                        <motion.div 
                          initial={{ rotateY: 15 }}
                          animate={{ rotateY: 0 }}
                          className="relative"
                        >
                          <img 
                            src={getImageUrl(currentCard.image)} 
                            alt={currentCard.nom} 
                            className="w-full max-w-95 mx-auto drop-shadow-[0_30px_30px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-700"
                          />
                        </motion.div>
                      </div>

                      {/* Section Plafonds (liste_details) & Avantages (privileges) */}
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-(--secondary-color1)/85 p-10 rounded-sm text-white shadow-2xl relative overflow-hidden">
                          <h4 className="text-lg font-bold mb-8 flex items-center gap-2">
                             <Info size={20} className="text-red-200" /> Détails techniques
                          </h4>
                          <div className="space-y-6">
                            {currentCard.liste_details && currentCard.liste_details.map((detail, i) => (
                              <div key={i} className="flex justify-between items-end border-b border-white/10 pb-4">
                                 <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{detail.libelle}</span>
                                 <span className="text-sm md:text-lg font-bold">{detail.valeur}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-white p-10 rounded-xl border border-gray-100 shadow-sm space-y-6">
                          <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                             <ShieldCheck size={20} className="text-(--primary-color)" /> Vos privilèges
                          </h4>
                          <ul className="space-y-4">
                            {currentCard.privileges && currentCard.privileges.map((privilege, i) => (
                              <li key={i} className="flex items-center gap-3 text-sm font-semibold text-gray-600">
                                 <div className="w-1.5 h-1.5 bg-(--primary-color) rounded-full" />
                                 {privilege.libelle}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Footer de Sécurité */}
                  <div className="bg-green-50/50 p-8 rounded-[2.5rem] border border-green-100 flex flex-col md:flex-row items-center justify-between gap-6">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-(--primary-color) shadow-sm">
                           <Lock size={24} />
                        </div>
                        <p className="text-sm font-bold text-gray-700">Toutes nos cartes {currentCard?.type_carte} sont protégées par le système de sécurité internationale.</p>
                     </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
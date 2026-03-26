import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ShieldCheck, Laptop, HelpCircle } from 'lucide-react'; 
import * as LucideIcons from 'lucide-react'; 
import { useNavigate } from 'react-router-dom';
import PageHero from '../components/partials/PageHero';
import SideSelector from '../components/partials/SideSelector';
import Modal from '../components/partials/Modal';
import RIBBlock from '../components/produit/RIBBox';
import Loader from '../components/partials/Loader';
import { partenairesService } from '../../api/partenaire';
import { type PartenaireService } from '../../data/users/service/transfersData';
import { DISTANCE_NAV } from '../../data/users/service/distanceBankingData';

export default function TransfersPage() {
  const navigate = useNavigate();
  const API_URL = "http://localhost:8000";
  const [activeSegment, setActiveSegment] = useState<string>('Paiement');
  const [selectedItem, setSelectedItem] = useState<PartenaireService | null>(null);
  const [partenaires, setPartenaires] = useState<PartenaireService[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. CHARGEMENT DES DONNÉES
  useEffect(() => {
    partenairesService.getAll()
      .then(data => {
        const rawData: PartenaireService[] = Array.isArray(data) ? data : (data.partenaires || []);
        const activeData = rawData.filter((p) => p.status?.toLowerCase().trim() === 'actif');
        
        setPartenaires(activeData);
        setTimeout(() => setLoading(false), 800);
      })
      .catch(err => {
        console.error("Erreur API Partenaires:", err);
        setLoading(false);
      });
  }, []);

  const getIcon = (iconName: string | undefined) => {
    if (!iconName) return <HelpCircle size={28} />;
    const IconComponent = (LucideIcons as unknown as Record<string, React.ElementType>)[iconName];
    return IconComponent ? <IconComponent size={28} /> : <HelpCircle size={28} />;
  };

  // 3. FILTRAGE 
  const currentItems = partenaires.filter(p => {
    const intituleCat = p.categorie?.intitule?.toLowerCase().trim() || "";
    const currentTab = activeSegment.toLowerCase().trim();
    return intituleCat === currentTab;
  });

  const segments = ['Paiement', 'Transfert Rapide', 'Transfert International'];

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      <div className={`w-full bg-[#F8FAFC] transition-opacity duration-700 ${loading ? "opacity-0" : "opacity-100"}`}>
        <PageHero 
          title="Paiements & Transferts"
          subtitle="VOTRE ARGENT EN TOUTE LIBERTÉ"
          description="Une plateforme unifiée pour vos obligations sociales et vos transferts mondiaux."
          currentPage="Paiements"
          backgroundImage="/images/hero-transfers.jpg"
        />

        <main className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-col lg:flex-row gap-12">
             
            <aside className="w-full lg:w-1/4">
              <SideSelector 
                items={DISTANCE_NAV} 
                activeId="transferts" 
                onSelect={(id) => navigate(DISTANCE_NAV.find(n => n.id === id)?.path || "/")} 
                label="Banque à distance"
              />
            </aside>

            <div className="flex-1 space-y-10">
              
              {/* SÉLECTEUR DE SEGMENTS */}
              <div className="flex p-1.5 bg-white rounded-2xl shadow-sm border border-gray-100 w-fit overflow-x-auto no-scrollbar">
                 {segments.map((tab) => (
                   <button 
                    key={tab}
                    onClick={() => setActiveSegment(tab)}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${activeSegment === tab ? 'bg-(--primary-color) text-white shadow-lg' : 'text-gray-400 hover:text-(--primary-color)'}`}
                   >
                     {tab}
                   </button>
                 ))}
              </div>

              {/* GRILLE DES PARTENAIRES */}
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeSegment}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className={activeSegment === 'Transfert Rapide' ? "grid grid-cols-2 md:grid-cols-4 gap-4" : "grid grid-cols-1 md:grid-cols-2 gap-6"}
                >
                  {currentItems.length > 0 ? currentItems.map((item) => (
                    item.type_affichage === 'COMPLET' ? (
                      /* VUE CARTES DÉTAILLÉES (Paiements ) */
                      <div key={item.id} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
                         <div className={`w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-(--primary-color) mb-6 group-hover:bg-(--primary-color) group-hover:text-white transition-all`}>
                            {getIcon(item.icone_nom)}
                         </div>
                         <h3 className="text-[18px] font-black text-gray-900 mb-3 uppercase tracking-tighter">{item.nom}</h3>
                         <div className="text-[14px] text-gray-500 font-medium leading-relaxed mb-8 line-clamp-2" dangerouslySetInnerHTML={{ __html: item.description || '' }} />
                         
                         <button 
                          onClick={() => setSelectedItem(item)}
                          className="flex items-center gap-2 text-[10px] font-black text-(--primary-color) uppercase tracking-widest cursor-pointer group-hover:gap-4 transition-all"
                         >
                           En savoir plus <ChevronRight size={14} />
                         </button>
                      </div>
                    ) : (
                      /* VUE LOGOS  (Transfert Rapide) */
                      <div key={item.id} className="bg-white p-6 rounded-xl border border-gray-100 flex items-center justify-center shadow-sm hover:shadow-md grayscale hover:grayscale-0 transition-all h-32 overflow-hidden">
                         <img 
                            src={item.logo?.startsWith('http') ? item.logo : `${API_URL}${item.logo}`} 
                            alt={item.nom} 
                            className="max-h-25 w-auto object-contain p-2" 
                          />
                      </div>
                    )
                  )) : (
                    <div className="col-span-full py-10 text-center text-gray-400 italic text-sm border-2 border-dashed border-gray-100 rounded-2xl">
                        Aucun service disponible dans cette catégorie.
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* BANNIÈRE SÉCURITÉ */}
              <div className="bg-green-950 rounded-[2.5rem] p-6 text-white flex flex-col md:flex-row items-center justify-between shadow-xl relative overflow-hidden">
                 <div className="flex items-center gap-6 relative z-10">
                    <ShieldCheck size={36} className="text-green-400" />
                    <div className="space-y-1">
                       <p className="text-lg font-bold tracking-tight uppercase italic">Transactions Sécurisées</p>
                       <p className="text-xs opacity-70">Utilisez BANGE Online pour vos transferts internationaux.</p>
                    </div>
                 </div>
                 <button className="bg-white text-green-950 px-6 py-2.5 rounded-xl font-black text-[10px] uppercase mt-4 md:mt-0 cursor-pointer">Conseils Sécurité</button>
              </div>
            </div>
          </div>
        </main>

        {/* MODALE DE DÉTAILS */}
        <Modal 
            isOpen={!!selectedItem} 
            onClose={() => setSelectedItem(null)}
            title={selectedItem?.nom}
            maxWidth="max-w-2xl"
        >
            <div className="space-y-8">
              {selectedItem?.introduction && (
                <p className="text-gray-600 text-sm font-semibold leading-relaxed italic border-l-4 border-(--primary-color) pl-4">
                    {selectedItem.introduction}
                </p>
              )}

              {selectedItem?.liste_details && selectedItem.liste_details.length > 0 && (
                  <div className="bg-[#E9F0EB] p-6 md:p-8 rounded-3xl border border-green-100 shadow-inner">
                  <h5 className="text-[10px] font-black text-(--primary-color) uppercase tracking-[0.2em] mb-6 text-center md:text-left">
                      Détails du règlement
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedItem.liste_details.map((info, idx) => (
                          <RIBBlock key={idx} label={info.libelle} value={info.valeur} />
                      ))}
                  </div>
                  </div>
              )}

              <div className="pt-6 border-t border-gray-100">
                  <p className="text-[11px] text-gray-400 font-bold mb-6">{selectedItem?.texte_pied_page}</p>
                  <button className="w-full bg-(--primary-color) text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer">
                      Connectez-vous pour transférer <Laptop size={18}/>
                  </button>
              </div>
            </div>
        </Modal>
      </div>
    </>
  );
}
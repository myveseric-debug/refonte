import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Users, Briefcase, Package } from 'lucide-react'; // Icônes pour remplacer pkg.icon
import PageHero from '../components/partials/PageHero';
import { packService } from '../../api/pack';
import { type Pack } from '../../data/users/produit/packagesData';
import Loader from '../components/partials/Loader';

export default function PackagesPage() {
  const [packs, setPacks] = useState<Pack[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    packService.getAll()
      .then(data => {
        // On s'assure que data est un tableau
        const rawData = Array.isArray(data) ? data : (data.packs || []);
        // On ne garde que les actifs
        setPacks(rawData.filter((p: Pack) => p.status === 'actif'));
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="w-full bg-[#F8FAFC]">
      <PageHero 
        title="Nos Packages Bancaires"
        subtitle="TOUT-EN-UN POUR VOTRE CONFORT"
        description="Choisissez la formule qui vous ressemble. Un seul tarif mensuel pour une multitude de services bancaires."
        currentPage="Packages"
        backgroundImage="/images/hero-packages.jpg"
      />

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter uppercase italic">
            Une offre adaptée à <span className="text-[#2A8A42]">chaque profil</span>
          </h2>
          <div className="w-20 h-1.5 bg-[#862333] mx-auto rounded-full" />
        </div>

        {/* --- SIGNAL SI AUCUN PACK --- */}
        {packs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[3.5rem] border border-dashed border-gray-200">
            <Package size={48} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-400 font-bold uppercase tracking-widest">Aucun package disponible actuellement</p>
          </div>
        ) : (
          /* --- GRILLE DES PACKS (TON DESIGN EXACT) --- */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packs.map((pkg, idx) => {
              // Logique pour l'icône (Mallette pour entreprise, Users pour particulier)
              const Icon = pkg.type_client === "ENTREPRISE" ? Briefcase : Users;
              // Logique Premium (Bordeaux si Entreprise, sinon Vert)
              const isPremium = pkg.type_client === "ENTREPRISE";

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative flex flex-col bg-white rounded-[3.5rem] p-10 border transition-all duration-500 hover:shadow-2xl group ${
                    isPremium ? 'border-[#862333]/20 shadow-red-900/5' : 'border-gray-100 shadow-sm'
                  }`}
                >
                  {/* Badge Profil */}
                  <div className="flex justify-between items-start mb-8">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner ${
                      isPremium ? 'bg-red-50 text-[#862333]' : 'bg-green-50 text-[#2A8A42]'
                    }`}>
                      <Icon size={28} />
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                      isPremium ? 'bg-[#862333] text-white' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {pkg.profil}
                    </span>
                  </div>

                  {/* Titre & Description */}
                  <div className="mb-8 space-y-3">
                    <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">{pkg.nom}</h3>
                    <p className="text-gray-500 text-sm font-medium leading-relaxed italic">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Liste des services inclus (Dynamique via Table Pivot) */}
                  <div className="grow space-y-4 mb-10">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Services inclus :</p>
                    <ul className="space-y-3">
                      {pkg.produits?.map((prod, i) => (
                        <li key={i} className="flex items-start gap-3 text-[13px] font-bold text-gray-700">
                          <Check size={16} className={isPremium ? "text-[#862333]" : "text-[#2A8A42]"} />
                          <span>{prod.nom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bouton d'action */}
                  <button className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                    isPremium 
                    ? 'bg-[#862333] text-white shadow-xl shadow-red-900/20 hover:bg-[#6b1c29]' 
                    : 'bg-[#2A8A42] text-white shadow-xl shadow-green-900/20 hover:bg-[#237035]'
                  }`}>
                    Souscrire au pack <ArrowRight size={16} />
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* --- SECTION INFOS BAS DE PAGE (TON DESIGN EXACT) --- */}
        <div className="mt-24 bg-white p-8 md:p-12 rounded-[3.5rem] border border-gray-100 shadow-sm text-center max-w-4xl mx-auto">
           <h3 className="text-xl font-bold text-gray-900 mb-4">Besoin d'un package sur-mesure ?</h3>
           <p className="text-gray-500 mb-8 font-medium">Nos conseillers en agence sont à votre disposition pour construire l'offre qui correspond exactement à vos besoins financiers.</p>
           <button className="px-10 py-4 border-2 border-[#2A8A42] text-[#2A8A42] rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#2A8A42] hover:text-white transition-all cursor-pointer">
              Prendre rendez-vous
           </button>
        </div>
      </main>
    </div>
  );
}
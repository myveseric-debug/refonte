import { motion } from 'framer-motion';
import { ShieldCheck, Smartphone, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageHero from '../components/partials/PageHero';
import SideSelector from '../components/partials/SideSelector';
import { MOBILE_FEATURES } from '../../data/users/service/mobileBankingData';
import { DISTANCE_NAV } from '../../data/users/service/distanceBankingData';

/**
 * @page MobileBanking
 * @description Présentation de l'application BANGE Mobile.
 */
export default function MobileBanking() {
  const navigate = useNavigate();
  const activeServiceId = 'mobile';

  return (
    <div className="w-full bg-[#F8FAFC]">
      {/* 1. HERO SECTION */}
      <PageHero 
        title="BANGE BANK MOBILE"
        subtitle="VOTRE BANQUE DANS LA POCHE"
        description="Emportez votre banque partout avec vous. Une application intuitive, rapide et sécurisée pour gérer vos finances au quotidien."
        currentPage="Mobile Banking"
        backgroundImage="/images/hero-mobilebanking.jpg"
      />

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* --- SIDEBAR NAVIGATION --- */}
          <aside className="w-full lg:w-1/4">
            <div className="sticky top-32">
              <SideSelector 
                items={DISTANCE_NAV} 
                activeId={activeServiceId} 
                onSelect={(id) => {
                  const target = DISTANCE_NAV.find(n => n.id === id);
                  if (target) navigate(target.path);
                }} 
                label="Banque à distance"
              />
            </div>
          </aside>

          {/* --- CONTENU PRINCIPAL --- */}
          <div className="flex-1 space-y-20">
            
            {/* Section 1 : Showcase App */}
            <section className="grid lg:grid-cols-2 gap-16 items-center bg-white p-8 md:p-14 rounded-[3.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
               <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
               >
                  <div className="space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tighter leading-tight">
                      L'expérience bancaire <br/> <span className="text-(--primary-color)">réinventée.</span>
                    </h2>
                    <p className="text-gray-500 text-lg font-medium leading-relaxed">
                      L'application BANGE Mobile vous offre une autonomie complète. Plus besoin de vous déplacer en agence pour vos opérations courantes.
                    </p>
                  </div>

                  {/* Badges de téléchargement Soft UI */}
                  <div className="flex flex-wrap gap-4 pt-4">
                     <button className="flex items-center gap-3 bg-gray-900 text-white px-6 py-3 rounded-2xl hover:bg-black transition-all shadow-xl">
                        <Download size={20} />
                        <div className="text-left">
                           <p className="text-[10px] font-bold uppercase opacity-60">Disponible sur</p>
                           <p className="text-sm font-black">App Store</p>
                        </div>
                     </button>
                     <button className="flex items-center gap-3 bg-gray-900 text-white px-6 py-3 rounded-2xl hover:bg-black transition-all shadow-xl">
                        <Smartphone size={20} />
                        <div className="text-left">
                           <p className="text-[10px] font-bold uppercase opacity-60">Disponible sur</p>
                           <p className="text-sm font-black">Google Play</p>
                        </div>
                     </button>
                  </div>
               </motion.div>

               {/* Mockup Smartphone  */}
               <div className="relative flex justify-center">
                  <div className="w-64 h-125 bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl relative overflow-hidden">
                     {/* Image de l'interface app à mettre ici */}
                     <img src="/images/bbm.jpg" alt="Bange App" className="w-full h-full object-cover" />
                  </div>
                  {/* Décoration de fond */}
                  <div className="absolute -z-10 w-80 h-80 bg-green-100 rounded-full blur-3xl opacity-50" />
               </div>
            </section>

            {/* Section 2 : Grille de fonctionnalités */}
            <section className="space-y-12">
               <div className="text-center space-y-2">
                  <h3 className="text-3xl font-bold text-gray-900 tracking-tight">Libérez votre potentiel</h3>
                  <p className="text-gray-400 font-medium">Tout ce dont vous avez besoin, au bout des doigts.</p>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {MOBILE_FEATURES.map((feature, i) => {
                    const Icon = feature.icon;
                    return (
                      <motion.div 
                        key={i}
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-start gap-6 group hover:shadow-xl transition-all duration-300"
                      >
                        <div className="w-14 h-14 bg-[#F8FAFC] rounded-2xl flex items-center justify-center text-(--primary-color) group-hover:bg-(--primary-color) group-hover:text-white transition-all shadow-inner">
                           <Icon size={28} />
                        </div>
                        <div className="space-y-2">
                           <h4 className="font-bold text-gray-900 uppercase text-sm tracking-tight">{feature.title}</h4>
                           <p className="text-xs text-gray-500 leading-relaxed font-medium">{feature.desc}</p>
                        </div>
                      </motion.div>
                    );
                  })}
               </div>
            </section>

            {/* Section 3 : Réassurance Sécurité (Bordeaux Bange) */}
           <section className="bg-green-950/95 rounded-[2.5rem] p-6 md:p-10 text-white relative overflow-hidden shadow-xl">
                {/* Lueur de fond plus discrète */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16" />
                
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Côté Gauche : Message principal réduit */}
                    <div className="flex flex-col md:flex-row items-center gap-5 max-w-2xl text-center md:text-left">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                            <ShieldCheck size={28} className="text-red-200" />
                        </div>
                        <div className="space-y-1">
                            <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                            Votre sécurité est notre priorité absolue.
                            </h3>
                            <p className="text-[13px] text-red-100 opacity-80 leading-relaxed font-medium">
                            Cryptage de pointe et authentification biométrique pour protéger vos données 24h/7.
                            </p>
                        </div>
                    </div>

                    
                </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}
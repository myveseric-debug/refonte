import { motion } from 'framer-motion';
import { ShieldCheck, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PageHero from '../components/partials/PageHero';
import SideSelector from '../components/partials/SideSelector'; // Import du composant réutilisable
import { WEB_BANKING_FEATURES, SUBSCRIPTION_STEPS } from '../../data/users/service/webBankingData';
import { DISTANCE_NAV } from '../../data/users/service/distanceBankingData';

/**
 * @page WebBankingInfo
 * @description Présentation détaillée du Web Banking avec navigation vers les services connexes.
 */
export default function WebBankingInfo() {
  const navigate = useNavigate(); // Ajoute le hook ici
  const activeServiceId = 'web';

  return (
    <div className="w-full bg-[#F8FAFC]">
      <PageHero 
        title="WEB BANKING"
        subtitle="SERVICES BANQUE À DISTANCE"
        description="Gérez votre argent en toute liberté, où que vous soyez et à n'importe quel moment, depuis votre ordinateur ou votre smartphone."
        currentPage="Web Banking"
        backgroundImage="/images/hero-webbanking.jpg"
      />

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* --- SIDEBAR : LIENS VERS AUTRES SERVICES --- */}
          <aside className="w-full lg:w-1/4">
            <div className="sticky top-32 space-y-6">
              <SideSelector 
                items={DISTANCE_NAV} 
                activeId={activeServiceId} 
                onSelect={(id) => {
                  const target = DISTANCE_NAV.find(n => n.id === id);
                  if (target) navigate(target.path); 
                }} 
                label="Banque à distance"
              />
              
              {/* Petit rappel de sécurité en sidebar */}
              <div className="p-6 bg-white rounded-4xl border border-gray-100 shadow-sm">
                <ShieldCheck className="text-(--primary-color) mb-3" size={24} />
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Sécurité BANGE</p>
                <p className="text-xs text-gray-600 mt-2 font-medium">Ne partagez jamais vos identifiants de connexion.</p>
              </div>
            </div>
          </aside>

          {/* --- CONTENU PRINCIPAL --- */}
          <div className="flex-1 space-y-20">
            
            {/* Introduction */}
            <section className="grid lg:grid-cols-2 gap-12 items-center bg-white p-8 md:p-12 rounded-[3.5rem] border border-gray-100 shadow-sm">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tighter leading-tight">
                  La banque à portée de <span className="text-(--primary-color)">clic.</span>
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed font-medium">
                  BANGE Online est le service de banque par Internet de BANGE Bank Cameroon. 
                  Simple, rapide et hautement sécurisé.
                </p>
                <Link to="/login-particulier" className="inline-flex items-center gap-2 bg-(--primary-color) text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-[#237035] transition-all">
                  Accéder au portail <Lock size={18}/>
                </Link>
              </motion.div>

              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-slate-50">
                <img src="/images/webanking.png" alt="Interface Bange Web" className="w-full h-full object-cover" />
              </div>
            </section>

            {/* Grille de fonctionnalités */}
            <section className="space-y-10">
              <div className="pl-4 border-l-4 border-(--primary-color)">
                <h3 className="text-2xl font-bold text-gray-900 tracking-tight">Ce que vous pouvez faire</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {WEB_BANKING_FEATURES.map((feat, i) => {
                  const Icon = feat.icon;
                  return (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -5 }}
                      className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm flex items-start gap-6 group transition-all"
                    >
                      <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-(--primary-color) group-hover:bg-(--primary-color) group-hover:text-white transition-all">
                        <Icon size={24} />
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-bold text-gray-900">{feat.title}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed font-medium">{feat.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* Adhésion */}
            <section className="bg-slate-900 rounded-[4rem] p-10 md:p-16 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-(--primary-color)/10 rounded-full blur-3xl" />
              <div className="relative z-10 space-y-10">
                <h3 className="text-3xl font-bold tracking-tight">Comment y adhérer ?</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  {SUBSCRIPTION_STEPS.map((s, i) => (
                    <div key={i} className="space-y-4">
                      <span className="text-4xl font-black text-(--primary-color) opacity-50">{s.step}</span>
                      <h4 className="font-bold text-lg leading-tight">{s.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import PageHero from '../components/partials/PageHero';
import { RECLAMATION_STEPS } from '../../data/users/service/reclamationData';
import { Link } from 'react-router-dom';

export default function Reclamations() {
  return (
    <div className="w-full bg-[#FDFDFD]">
      {/* 1. HERO SECTION */}
      <PageHero 
        title="Réclamations"
        subtitle="VOTRE SATISFACTION EST NOTRE PRIORITÉ"
        description="Parce que votre avis compte, nous mettons tout en œuvre pour traiter vos demandes avec diligence et transparence."
        currentPage="Réclamation"
        backgroundImage="/images/hero-reclamation.jpg"
      />

      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        
        {/* --- 2. HEADER D'INTRODUCTION (Contraste renforcé) --- */}
        <section className="text-center max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            <span className="text-[14px] font-narrow font-bold uppercase tracking-[0.2em] text-(--secondary-color2)">
                Souhaitez-vous déposer une réclamation ?
            </span>
            <h2 className="text-4xl md:text-6xl font-narrow font-bold text-gray-900 leading-tight tracking-tighter">
              Nous sommes à votre écoute. <br/>
              <span className="text-(--primary-color) italic">Votre satisfaction est notre priorité.</span>
            </h2>
            <div className="w-24 h-1.5 bg-[#862333] mx-auto rounded-full" />
          </div>
            <Link to="/reclamations/formulaire">
                <button className="bg-(--primary-color) text-white px-12 py-5 rounded-2xl font-narrow font-bold text-sm uppercase tracking-widest shadow-2xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 transition-all active:scale-95 cursor-pointer flex items-center gap-3 mx-auto">
                Déposer une réclamation <ArrowRight size={20} />
                </button>
            </Link> 
        </section>

        {/* --- 3. LE PROCESSUS (Layout Corrigé & Visible) --- */}
        <section className="space-y-20">
          <div className="text-center space-y-4">
             <h3 className="text-3xl md:text-4xl font-narrow font-bold text-gray-900 uppercase tracking-tighter">
                Comment se passent les réclamations ?
             </h3>
             <p className="text-gray-400 font-medium italic">Un parcours transparent en 3 étapes clés</p>
          </div>

          <div className="space-y-16">
            {RECLAMATION_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="grid lg:grid-cols-12 gap-0 md:gap-8 items-stretch group"
                >
                  {/* COLONNE GAUCHE : LE PILIER (Titre + Résumé) */}
                  <div className="lg:col-span-4 bg-slate-50 p-10 rounded-[2.5rem] flex flex-col border border-gray-100 transition-all duration-500 group-hover:bg-white group-hover:shadow-2xl group-hover:border-(--primary-color)/20">
                    {/* Conteneur de l'icône (Séparé du texte) */}
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-(--primary-color) shadow-sm mb-8 shrink-0 border border-gray-50">
                       <Icon size={28} />
                    </div>
                    
                    <div className="space-y-4">
                        <h4 className="text-2xl font-narrow font-bold text-gray-900 uppercase tracking-tight leading-tight">
                        {step.title}
                        </h4>
                        <p className="text-sm text-gray-500 font-medium leading-relaxed italic">
                            {step.subtitle}     
                        </p>
                    </div>
                  </div>

                  {/* COLONNE DROITE : LE DÉTAIL (Plus lisible) */}
                  <div className="lg:col-span-8 bg-white p-10 md:p-14 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-center relative overflow-hidden">
                    {/* Filigrane d'index */}
                    <span className="absolute -top-4 -right-4 text-[120px] font-black text-gray-50 pointer-events-none uppercase">
                        0{idx + 1}
                    </span>

                    {step.content ? (
                      <div className="grid md:grid-cols-2 gap-12 relative z-10">
                        {step.content.map((block, i) => (
                          <div key={i} className="space-y-6">
                            <h5 className="font-narrow font-bold text-(--primary-color) text-sm uppercase tracking-[0.15em] flex items-center gap-2">
                                <div className="w-2 h-2 bg-(--primary-color) rounded-full" />
                                {block.subtitle}
                            </h5>
                            <ul className="space-y-4">
                              {block.items.map((item, j) => (
                                <li key={j} className="flex items-start gap-3 text-[14px] font-bold text-gray-600">
                                   <CheckCircle2 size={18} className="text-green-500 mt-0.5 shrink-0" />
                                   {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-8 relative z-10">
                        <p className="text-gray-700 text-lg font-medium leading-relaxed border-l-4 border-(--primary-color) pl-6 italic">
                            {step.text}
                        </p>
                        {step.items && (
                          <div className="flex flex-wrap gap-3">
                            {step.items.map((it, i) => (
                              <div key={i} className="flex items-center gap-2 bg-green-50 px-5 py-2.5 rounded-xl text-xs font-black uppercase text-(--primary-color) shadow-sm">
                                <CheckCircle2 size={14} /> {it}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

      </main>
    </div>
  );
}
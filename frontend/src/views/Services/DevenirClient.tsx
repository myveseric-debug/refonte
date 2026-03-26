import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Users, Building2 } from 'lucide-react';
import PageHero from '../components/partials/PageHero';
import { STEPS, REQUIRED_DOCS } from '../../data/users/service/devenirclientData';
import { Link } from 'react-router-dom';

export default function BecomeClient() {
  const [isBusiness, setIsBusiness] = useState(false);

  return (
    <div className="w-full bg-[#F8FAFC]">
      <PageHero 
        title="Ouvrir un compte chez BANGE"
        subtitle="DEVENEZ CLIENT EN QUELQUES ÉTAPES"
        description="Rejoignez une institution dynamique et profitez de services bancaires innovants adaptés à vos ambitions."
        currentPage="Devenir Client"
        backgroundImage="/images/hero-become-client.jpg"
      />

      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        
        {/* --- SECTION 1 : LE PARCOURS (STEPS) --- */}
        <section className="space-y-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">C'est simple de nous rejoindre</h2>
            <p className="text-gray-500 mt-4 font-medium">Trois étapes suffisent pour donner une nouvelle dimension à vos finances.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Ligne de connexion (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -z-10" />
            
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div 
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col items-center text-center relative group hover:shadow-xl transition-all duration-500"
                >
                  <div className="absolute -top-6 w-12 h-12 bg-(--secondary-color1) text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg">
                    {s.id}
                  </div>
                  <div className="w-16 h-16 bg-green-50 text-(--secondary-color2) rounded-3xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* --- SECTION 2 : DOCUMENTS REQUIS (SWITCHER) --- */}
        <section className="bg-white shadow-sm border border-gray-100  ">
          <div className="grid lg:grid-cols-2 ">
            
            {/* Côté Gauche : Contrôle */}
            <div className="p-10 md:p-20 bg-green-800/50 space-y-8 flex flex-col justify-center border-2 border-green-500  ">
              <div className="space-y-4">
                <h3 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">Les pièces à fournir</h3>
                <p className="text-gray-800 font-medium leading-relaxed">
                  Afin de traiter votre demande dans les plus brefs délais, assurez-vous de disposer des documents originaux lors de votre passage en agence.
                </p>
              </div>

              {/* Toggle Style Bange */}
              <div className="flex items-center gap-4 bg-white p-2 rounded-2xl w-fit shadow-sm border border-gray-100">
                <button 
                  onClick={() => setIsBusiness(false)}
                  className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${!isBusiness ? 'bg-(--primary-color) text-white shadow-lg' : 'text-gray-400'}`}
                >
                  Particulier
                </button>
                <button 
                  onClick={() => setIsBusiness(true)}
                  className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isBusiness ? 'bg-(--primary-color) text-white shadow-lg' : 'text-gray-400'}`}
                >
                  Entreprise
                </button>
              </div>
            </div>

            {/* Côté Droit : Liste dynamique */}
            <div className="p-10 md:p-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={isBusiness ? 'biz' : 'part'}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 mb-8">
                     {isBusiness ? <Building2 className="text-(--primary-color)" size={28}/> : <Users className="text-(--primary-color)" size={28}/>}
                     <h4 className="text-xl font-bold text-gray-900">
                       Dossier {isBusiness ? 'Personne Morale' : 'Personne Physique'}
                     </h4>
                  </div>
                  
                  <div className="grid gap-4">
                    {(isBusiness ? REQUIRED_DOCS.business : REQUIRED_DOCS.particular).map((doc, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-green-100 transition-all">
                        <CheckCircle2 size={20} className="text-(--primary-color) mt-0.5 shrink-0" />
                        <span className="text-sm font-semibold text-gray-700">{doc}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </section>

       {/* --- SECTION 3 : OUVRIR MON COMPTE --- */}
        <section className="space-y-12">
          
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-(--primary-color) tracking-tight">
              COMMENT OUVRIR MON COMPTE BANGE BANK CAMEROUN ?
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 overflow-hidden shadow-xl">

            {/* COLONNE 1 : EN LIGNE */}
            <div className="flex flex-col">
              
              <img
                src="/images/gal6.jpg"
                alt="ouvrir compte en ligne"
                className="h-80 w-full object-cover"
              />

              <div className="bg-green-700 text-white p-10 space-y-6">
                <h3 className="text-lg font-bold uppercase">
                  OUVRIR MON COMPTE BANCAIRE EN LIGNE
                </h3>

                <p className="text-sm leading-relaxed opacity-90">
                  Veuillez remplir le formulaire de pré-ouverture. Une fois le formulaire
                  rempli, vous pouvez poursuivre la procédure dans votre agence.
                </p>

                <Link
                  to="/pre-ouverture"
                  className="inline-block font-bold text-sm underline hover:opacity-80 transition"
                >
                  Je commence la procédure →
                </Link>
              </div>

            </div>


            {/* COLONNE 2 : EN AGENCE */}
            <div className="flex flex-col">
              
              <img
                src="/images/gal5.jpg"
                alt="ouvrir compte en agence"
                className="h-80 w-full object-cover"
              />

              <div className="bg-lime-700 text-white p-10 space-y-6">
                <h3 className="text-lg font-bold uppercase">
                  OUVRIR MON COMPTE BANCAIRE EN AGENCE
                </h3>

                <p className="text-sm leading-relaxed opacity-90">
                  Trouvez l’agence la plus proche pour rencontrer un conseiller clientèle
                  qui vous guidera pour l’ouverture d’un compte bancaire.
                </p>

                <Link
                  to="/agences"
                  className="inline-block font-bold text-sm underline hover:opacity-80 transition"
                >
                  Je trouve une agence →
                </Link>
              </div>

            </div>

          </div>

        </section>

      </main>
    </div>
  );
}
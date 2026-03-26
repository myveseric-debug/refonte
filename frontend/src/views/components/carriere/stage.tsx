import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Sparkles } from 'lucide-react';

interface Props {
  onApplyClick: () => void;
}

export default function InternshipBanner({ onApplyClick }: Props) {
  return (
    <section className="w-full py-12">
      {/* Container principal qui prend toute la largeur avec un max-width pour le contenu */}
      <div className="bg-green-900/70  overflow-hidden relative shadow-2xl border border-white/10 ">
        
        {/* Cercles décoratifs Soft UI - Positionnés pour un format large */}
        <div className="absolute top-0 left-0 w-96 h-full bg-white/5 rounded-full blur-[100px] -ml-20" />
        <div className="absolute top-0 right-0 w-64 h-full bg-black/10 rounded-full blur-[80px] -mr-10" />

        <div className="max-w-7xl mx-auto px-8 md:px-12 py-10 grid lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* --- CÔTÉ GAUCHE : VISUEL COMPACT (4/12) --- */}
          <div className="lg:col-span-4 flex justify-center relative h-48 md:h-56">

            {/* Pile de cartes format paysage/compact */}
            <div className="absolute w-64 h-40 bg-white/10 rounded-2xl rotate-3 translate-x-4 translate-y-2 border border-white/10" />
            
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 0 }}
                className="relative w-64 h-40 bg-white rounded-2xl shadow-2xl p-6 flex flex-col justify-between border border-gray-50"
              >
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white shadow-md">
                    <GraduationCap size={20} />
                  </div>
                  <Sparkles className="text-amber-200" size={16} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-gray-900 leading-tight">
                    BANGE <span className="text-green-900">BANK</span>
                  </h3>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Programme de stages </p>
                </div>
              </motion.div>
           </div>

          {/* --- CÔTÉ DROIT : CONTENU LARGE (8/12) --- */}
          <div className="lg:col-span-8 text-white flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <span className="bg-green-500 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  Nouveau
                </span>
                <h2 className="text-2xl md:text-4xl font-bold tracking-tighter leading-tight">
                  Lancez votre carrière à la <span className="text-green-500">BANGE.</span>
                </h2>
              </div>
              <p className="text-red-50/80 text-sm md:text-base leading-relaxed font-medium">
                Étudiant ou jeune diplômé ? Profitez d'une immersion au sein de l'institution bancaire qui propulse l'économie de la zone CEMAC.
              </p>
            </div>

            {/* CTA Bouton - Très large et cliquable */}
            <div className="shrink-0">
              <button 
                onClick={onApplyClick}
                className="group bg-green-500 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-green-900 transition-all active:scale-95 flex items-center gap-3 cursor-pointer"
              >
                Candidature Spontanée / Stage
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
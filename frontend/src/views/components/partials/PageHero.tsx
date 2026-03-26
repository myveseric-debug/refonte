import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PageHeroProps {
  title: string;
  subtitle: string;
  description: string;
  currentPage: string;
  backgroundImage: string;
}

const PageHero: React.FC<PageHeroProps> = ({ 
  title, 
  subtitle, 
  description,
  currentPage, 
  backgroundImage 
}) => {
  return (
    <section className="relative w-full h-120 lg:h-130 bg-gray-200 overflow-hidden">
      
      {/* 1. IMAGE DE FOND AVEC OPACITÉ ADAPTÉE */}
      <img
        src={backgroundImage}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-100"
      />

      {/* 2. OVERLAY DÉGRADÉ (On assombrit un peu plus pour le contraste) */}
      <div className="absolute inset-0 bg-linear-to-r from-(--primary-color)/70 via-black/30 to-transparent" />

      {/* 3. LE CONTENU */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-5 md:pt-20">
          
          <div className="max-w-3xl space-y-6">
            
            {/* FIL D'ARIANE - Visibilité renforcée */}
            <nav className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white z-20">
              <Link to="/" className="hover:text-(--primary-color) transition-colors opacity-80">Accueil</Link>
              <ChevronRight size={12} className="text-(--primary-color) stroke-[3px]" />
              <span className="bg-white/10 backdrop-blur-md px-2 py-0.5 rounded text-white shadow-sm"> 
                {currentPage} 
              </span>
            </nav>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6"
            >
              {/* BADGE VERT (var(--primary-color)) */}
              <div className="inline-block px-2 py-1 md:px-4 md:py-2 bg-(--primary-color) rounded-sm shadow-xl border-l-4 border-green-300">
                <span className="text-white text-[6px] md:text-[10px] font-black uppercase tracking-widest">
                  {subtitle}
                </span>
              </div>

              {/* TITRE */}
              <h1 className="text-3xl md:text-5xl  text-white leading-tight tracking-tighter drop-shadow-lg">
                {title}
              </h1>

              {/* DESCRIPTION - Amélioration du contraste (text-white au lieu de slate-200) */}
              <p className="text-sm md:text-lg italic text-white font-medium leading-relaxed max-w-2xl drop-shadow-md opacity-90">
                {description}
              </p>

              {/* BARRE D'ACCENT BORDEAUX */}
              <div className="relative w-full mt-10 pointer-events-none">              
                <div 
                  className="absolute bottom-1 left-[-12%] w-[45%] h-5 -skew-x-35 transform"
                  style={{ background: 'linear-gradient(90deg, var(--primary-color) 0%, var(--secondary-color2) 100%)', opacity: 50}}
                />
                <div 
                  className="absolute bottom-1 left-[-12%] w-full h-1 -mb-3.75 -skew-x-35 transform"
                  style={{ background: 'linear-gradient(90deg, var(--primary-color) 0%, var(--secondary-color2) 100%)', opacity: 50}}
                />
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
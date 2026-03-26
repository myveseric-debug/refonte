import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Plus, type LucideIcon } from 'lucide-react';

/**
 * @interface AdminPageHeaderProps
 * Contrat de données pour l'en-tête de page Admin
 */
interface AdminPageHeaderProps {
  titre: string;          
  soustitre?: string; 
  lien: { label: string; path: string }[]; 
  currentPage: string;     
  buttonLabel?: string;    
  buttonPath?: string; 
  icon?: LucideIcon;       
}

export default function AdminPageHeader({
  titre,
  soustitre,
  lien,
  currentPage,
  buttonLabel,
  buttonPath = "#",
  icon: Icon = Plus
}: AdminPageHeaderProps) {

  // Classe unique pour le style du bouton-lien 
  const buttonStyle = `
    inline-flex items-center gap-3 px-8 py-4 
    bg-[#2A8A42] text-white rounded-2xl 
    font-[family:var(--font-bange-main)] font-bold text-xs uppercase tracking-[0.15em] 
    shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:scale-105 
    transition-all duration-300 group active:scale-95
  `;

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
      
      <div className="space-y-3">
        {/* --- FIL D'ARIANE --- */}
        <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {lien.map((item, index) => (
            <React.Fragment key={index}>
              <Link to={item.path} className="hover:text-[#2A8A42] transition-colors">
                {item.label}
              </Link>
              <ChevronRight size={10} />
            </React.Fragment>
          ))}
          <span className="text-[#2A8A42]">{currentPage}</span>
        </nav>

        {/* --- TITRE DE PAGE  --- */}
        <h1 className="text-3xl font-(--font-bange-main) text-gray-900 uppercase italic tracking-tighter leading-tight">
          {titre} {soustitre && <span className="text-[#2A8A42] ml-1">{soustitre}</span>}
        </h1>
      </div>

      {/* --- LE BOUTON QUI EST UN LIEN --- */}
      {buttonLabel && (
        <Link to={buttonPath} className={buttonStyle}>
          <Icon size={18} className="group-hover:rotate-90 transition-transform duration-500" />
          <span>{buttonLabel}</span>
        </Link>
      )}

    </div>
  );
}
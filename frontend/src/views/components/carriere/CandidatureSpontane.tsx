import React, { useState } from 'react';
import { User, Mail,  Upload, Send, Phone, MapPin, } from 'lucide-react';

/**
 * @interface SpontaneousApplicationProps
 * Définition des propriétés acceptées par le composant.
 */
interface SpontaneousApplicationProps {
  onClose?: () => void; // Le '?' signifie que c'est optionnel
}

export default function SpontaneousApplication({ onClose }: SpontaneousApplicationProps) {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici : Logique d'envoi API...
    alert("Candidature transmise avec succès !");
    
    // Si la fonction onClose est fournie (cas de la modale), on l'exécute
    if (onClose) onClose();
  };

  return (
    <section className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border-2 border-(--secondary-color1) max-w-3xl mx-auto">
      <div className="mb-8 space-y-1 text-center md:text-left">
        <h2 className="text-xl md:text-2xl font-black text-gray-900 tracking-tighter  uppercase">
          Candidature <span className="text-[#2A8A42]">Spontanée</span>
        </h2>
        <p className="text-xs italic font-medium text-gray-400">Rejoignez l'aventure BANGE Bank Cameroon.</p>
        <div className="w-full h-2 bg-linear-to-r from-(--primary-color) via-(--secondary-color2) to-(--secondary-color3) rounded-r-xl mx-auto md:mx-0 mt-2" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[9px] font-black  tracking-widest text-gray-400 ml-1">Nom & Prénom *</label>
            <div className="relative group">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#2A8A42] transition-colors" size={16} />
              <input type="text" required placeholder="Votre nom complet" className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-bold text-gray-700 text-xs" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Email *</label>
            <div className="relative group">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#2A8A42] transition-colors" size={16} />
              <input type="email" required placeholder="votre@email.com" className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-bold text-gray-700 text-xs" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[9px] font-black  tracking-widest text-gray-400 ml-1">Numero de téléphone *</label>
            <div className="relative group">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#2A8A42] transition-colors" size={16} />
              <input type="text" required placeholder="Votre numéro de téléphone" className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-bold text-gray-700 text-xs" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Ville *</label>
            <div className="relative group">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#2A8A42] transition-colors" size={16} />
              <select name="ville" id="ville" className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-bold text-gray-700 text-xs">
                <option value="">Sélectionnez  ville</option>
                <option value="douala">Douala</option>
                <option value="yaounde">Yaounde</option>
                <option value="kribi">Kribi</option>
              </select>  
            </div>
          </div>
        </div>
        
        <div className="space-y-1.5">
          <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Votre CV (PDF) *</label>
          <div className="relative">
            <input type="file" id="cv-upload-modal" className="hidden" onChange={handleFileChange} accept=".pdf" />
            <label htmlFor="cv-upload-modal" className="w-full flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-100 rounded-2xl bg-gray-50 hover:bg-green-50/50 hover:border-[#2A8A42]/20 transition-all cursor-pointer group">
              <Upload className="text-gray-300 group-hover:text-[#2A8A42] mb-2 transition-colors" size={24} />
              <p className="text-[11px] font-bold text-gray-500 group-hover:text-[#2A8A42]">
                {fileName ? fileName : "Joindre mon CV"}
              </p>
            </label>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Votre Lettre de motivation (PDF) *</label>
          <div className="relative">
            <input type="file" id="cv-upload-modal" className="hidden" onChange={handleFileChange} accept=".pdf" />
            <label htmlFor="cv-upload-modal" className="w-full flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-100 rounded-2xl bg-gray-50 hover:bg-green-50/50 hover:border-[#2A8A42]/20 transition-all cursor-pointer group">
              <Upload className="text-gray-300 group-hover:text-[#2A8A42] mb-2 transition-colors" size={24} />
              <p className="text-[11px] font-bold text-gray-500 group-hover:text-[#2A8A42]">
                {fileName ? fileName : "Joindre ma lettre "}
              </p>
            </label>
          </div>
        </div>

        <div className="pt-2 flex justify-center">
          <button type="submit" className="w-full md:w-auto px-10 py-3.5 bg-[#2A8A42] text-white rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-green-900/10 hover:bg-[#237035] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 cursor-pointer active:scale-95">
            Soumettre <Send size={14} />
          </button>
        </div>
      </form>
    </section>
  );
}
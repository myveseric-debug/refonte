import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {ArrowLeft, Send, } from 'lucide-react';
import AdminPageHeader from '../../../components/PageHeader';
import { categoriePartenaireService } from '../../../../api/Categoriepartenaire';

export default function AddPartnerCategory() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    intitule:'',
    status:"actif"
  });

  // Gestion des saisies
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
  };


const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
    setIsSubmitting(true);

      const data = new FormData();
      data.append('intitule', formData.intitule);
      data.append('status', formData.status);
      
      try {
        await categoriePartenaireService.create(data);
        alert("categorie créée avec succès !");
        navigate("/admin/categorie_partenaire");
      } catch (error) {
          console.error("Erreur API :", error);
          alert("Une erreur est survenue lors de l'envoi.");
      } finally {
        setIsSubmitting(false);
      }
  };

  return (
    <div className="space-y-8 font-sans pb-20">
      
      {/* --- 1. HEADER  --- */}
      <AdminPageHeader 
        titre="Ajouter une"
        soustitre="Categorie"
        lien={[{ label: "Categorie", path: "/admin/" }]}
        currentPage="Categorie de Partenaire"
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer"
      >
        <ArrowLeft size={20} /> Retour à la liste
      </button>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
            
            {/* --- 2. COLONNE GAUCHE : CONTENU (8/12) --- */}
            <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-8 md:p-12 rounded-2xl  shadow-green-200  border-(--primary-color) border shadow-lg borderspace-y-8">
                
                {/* Champ Titre */}
                <div className="space-y-2 mb-5">
                  <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2 ">Entrez l'intitulé <span className='text-red-600'>*</span></label>
                  <input 
                      type="text"
                      name="intitule"
                      value={formData.intitule}
                      required
                      placeholder="Ex:Transfert Rapide-"
                      className="w-full px-6 mt-3 py-4 bg-gray-50 border border-green-200 rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm text-gray-800"
                      onChange={handleChange}
                  />
                </div>
                {/* Champ status */}
                <div className="space-y-2 mb-5 hidden">
                  <label className="text-[13px]  font-black text-gray-400 uppercase tracking-widest ml-2 ">Entrez l'intitulé <span className='text-red-600'>*</span></label>
                  <input 
                      type="text"
                      name="status"
                      value={formData.status}
                      required
                      placeholder="Ex:Pqie,ent"
                      className="w-full px-6 mt-3 py-4 bg-gray-50 border border-green-200 rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm text-gray-800"
                      onChange={handleChange}
                  />
                </div>

            </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
            {/* BOUTON DE VALIDATION */}
            <button type="submit" className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-(--font-bange-main) 
                text-sm uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-3">
                 {isSubmitting ? "Envoi..." : "Enregistrer la categorie"} <Send size={18} />
            </button>
            </aside>

        </form>
    </div>
  );
}
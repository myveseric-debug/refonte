import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {ArrowLeft, Image as ImageIcon, Tag, Calendar, Send ,Plus} from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { pubService } from '../../../api/pub';

/**
 * @page AddArticle
 * @description Formulaire de création d'une nouvelle publicite.
 * Design: Split Layout (Contenu / Paramètres).
 */
export default function AddPublicite() {
  const navigate = useNavigate();
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null); 
  const [isSubmitting, setIsSubmitting] = useState(false);


 
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    date_debut:'',
    date_fin:'',
    status: 'actif'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
   };
  
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setImageFile(file); 
        setPreviewImage(URL.createObjectURL(file)); 
      }
    };
  
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      
      if (!imageFile) {
          alert("Veuillez sélectionner une image.");
          return;
      }
  
  setIsSubmitting(true);

  
    const data = new FormData();
    data.append('titre', formData.titre);
    data.append('description', formData.description);
    data.append('status', formData.status);
    data.append('date_debut', formData.date_debut);
    data.append('date_fin', formData.date_fin);
    data.append('image', imageFile);

    try {
      await pubService.create(data);
      alert("pub créée avec succès !");
      navigate("/admin/publicites");
    } catch (error) {
        console.error("Erreur API :", error);
        alert("Une erreur est survenue lors de l'envoi.");
    } finally {
      setIsSubmitting(false);
    }
};

  return (
    <div className="space-y-8 font-sans pb-20">
      
      {/* --- 1. HEADER RÉUTILISABLE --- */}
      <AdminPageHeader 
        titre="Créer une"
        soustitre="Publicités"
        lien={[{ label: "Publicité", path: "/admin/Publicites" }]}
        currentPage="Nouvelle Publicité"
      />

      {/* BOUTON RETOUR RAPIDE */}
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
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2 ">Titre de la publicité <span className='text-red-600'>*</span></label>
              <input 
                type="text"
                name="titre"
                value={formData.titre}
                required
                placeholder="Ex: Lancement du nouveau service Agribanking..."
                className="w-full px-6 mt-3 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm text-gray-800"
                onChange={handleChange}
              />
            </div>

            {/* Champ Contenu  */}
            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Description de la publicité <span className='text-red-600'>*</span></label>
              <textarea 
                name="description"
                rows={15}
                value={formData.description}
                required
                placeholder="Rédigez la description ici..."
                className="w-full px-8 py-6  mt-3  bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-medium text-gray-600 leading-relaxed resize-none shadow-inner"
                onChange={handleChange}
              ></textarea>
            </div>
          </div>
        </div>

        {/* --- 3. COLONNE DROITE : PARAMÈTRES (4/12) --- */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Bloc Image à la une */}
          <div className="bg-white p-8 rounded-2xl border shadow-lg space-y-6">
            <h3 className="text-sm font-black uppercase flex items-center gap-2">
              <ImageIcon size={18} className="text-[#2A8A42]" /> Image de la paublicité
            </h3>
            <div className="relative group cursor-pointer">
              <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer" required />
              <div className={`aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden ${previewImage ? 'p-0' : 'bg-gray-50'}`}>
                {previewImage ? <img src={previewImage} className="w-full h-full object-cover" /> : <Plus size={24} />}
              </div>
            </div>
          </div>

          {/* Bloc Publication & Tags */}
          <div className="bg-white p-8  rounded-2xl border shadow-green-200  border-(--primary-color) shadow-lg  space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Tag size={18} className="text-[#862333]" /> Paramètres
            </h3>

            <div className="space-y-4">
              

              {/* Date */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Date (Debut de la publicité)</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                  <input 
                    type="date" 
                    name="date_debut"
                    value={formData.date_debut}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none"
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Date (Fin de la publicité)</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                  <input 
                    type="date" 
                    name="date_fin"
                    value={formData.date_fin}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none"
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="space-y-1.5 hidden">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Status</label>
                <div className="relative">
                  <input 
                    type="text" 
                    name="status"
                    value={formData.status}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none"
                    onChange={handleChange}
                    
                  />
                </div>
              </div>
              
            </div>
          </div>

          {/* BOUTON DE VALIDATION */}
          <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl hover:bg-[#237035] transition-all flex items-center justify-center gap-3">
            {isSubmitting ? "Envoi..." : "Publier la publicité"} <Send size={18} />
          </button>
        </aside>

      </form>
    </div>
  );
}
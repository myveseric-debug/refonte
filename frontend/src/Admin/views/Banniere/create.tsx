import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {ArrowLeft, Image as ImageIcon, Tag, Send ,Plus} from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { bannerService } from '../../../api/banner';

export default function AddBanniere() {
  const navigate = useNavigate();
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null); 
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    type: 'caroussel', 
    page: 'home',     
    soustitre: '',
    titre: '',
    description: '',
    ordre: 1,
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
    data.append('soustitre', formData.soustitre);
    data.append('description', formData.description);
    data.append('type', formData.type);
    data.append('page', formData.page);
    data.append('ordre', String(formData.ordre)); 
    data.append('status', formData.status);
    data.append('image', imageFile);

    try {
      await bannerService.create(data);
      alert("Bannière créée avec succès !");
      navigate("/admin/bannieres");
    } catch (error) {
        console.error("Erreur API :", error);
        alert("Une erreur est survenue lors de l'envoi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 font-sans pb-20">
      {/* ... Header et bouton retour ... */}
      <AdminPageHeader 
        titre="Créer une"
        soustitre="Bannière"
        lien={[{ label: "Bannière", path: "/admin/Bannieres" }]}
        currentPage="Nouvelle Bannière"
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer"
      >
        <ArrowLeft size={20} /> Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        {/* COLONNE GAUCHE (Titre, Sous-titre, Description) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl  shadow-green-200  border-(--primary-color) border shadow-lg borderspace-y-8">
            
            {/* Champ Titre */}
            <div className="space-y-2 mb-5">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2 ">Titre de la bannière <span className='text-red-600'>*</span></label>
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
            <div className="space-y-2 mb-5">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2 ">Sous-Titre <span className='text-red-600'>*</span></label>
              <input 
                type="text"
                name="soustitre"
                value={formData.soustitre}
                required
                placeholder="Ex: Lancement du nouveau service Agribanking..."
                className="w-full px-6 mt-3 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm text-gray-800"
                onChange={handleChange}
              />
            </div>

            {/* Champ Contenu  */}
            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Description <span className='text-red-600'>*</span></label>
              <textarea 
                name="description"
                value={formData.description}
                rows={10}
                required
                placeholder="Rédigez la description ici..."
                className="w-full px-4 py-3  mt-3  bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-medium text-gray-600 leading-relaxed resize-none shadow-inner"
                onChange={handleChange}
              ></textarea>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Bloc Image */}
          <div className="bg-white p-8 rounded-2xl border shadow-lg space-y-6">
            <h3 className="text-sm font-black uppercase flex items-center gap-2">
              <ImageIcon size={18} className="text-[#2A8A42]" /> Image
            </h3>
            <div className="relative group cursor-pointer">
              <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer" required />
              <div className={`aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden ${previewImage ? 'p-0' : 'bg-gray-50'}`}>
                {previewImage ? <img src={previewImage} className="w-full h-full object-cover" /> : <Plus size={24} />}
              </div>
            </div>
          </div>

          {/* Bloc Paramètres */}
          <div className="bg-white p-8 rounded-2xl border shadow-lg space-y-6">
            <h3 className="text-sm font-black uppercase flex items-center gap-2">
              <Tag size={18} className="text-[#862333]" /> Paramètres
            </h3>

            <div className="space-y-4">
                {/* TYPE */}
                <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">Type d'affichage</label>
                    <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs outline-none">
                        <option value="caroussel">Carrousel (Accueil)</option>
                        <option value="static">Statique (Pages)</option>
                    </select>
                </div>

                {/* PAGE (CORRIGÉ ICI) */}
                <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">Page ciblée</label>
                    <select name="page" value={formData.page} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs outline-none">                           
                        <option value="home">Home</option>
                        <option value="contact">Contact</option>
                        <option value="faq">Faq</option>
                        <option value="mission">Mission & Valeurs</option>
                    </select>
                </div>

                {/* ORDRE */}
                <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">Ordre d'affichage</label>
                    <input type="number" name="ordre" value={formData.ordre} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs outline-none" onChange={handleChange} />
                </div>

                {/* STATUT */}
                <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">Statut</label>
                    <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs outline-none">
                        <option value="actif">Actif</option>
                        <option value="inactif">Inactif</option>
                    </select>
                </div>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl hover:bg-[#237035] transition-all flex items-center justify-center gap-3">
            {isSubmitting ? "Envoi..." : "Créer la Bannière"} <Send size={18} />
          </button>
        </aside>
      </form>
    </div>
  );
}
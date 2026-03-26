import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, Tag, Calendar, Send ,Plus} from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { actualiteService } from '../../../api/actualite';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

/**
 * @page AddArticle
 * @description Formulaire de création d'une nouvelle actualité.
 */
export default function AddArticle() {
  
  const navigate = useNavigate();
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    date_actu: new Date().toISOString().split('T')[0],
    status: 'actif',
  });

  //fonction pour l'editeur
 const handleEditorChange = (content: string) => {
    setFormData(prev => ({ ...prev, description: content }));
  };

  // Configuration de la barre d'outils 
  const modules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'blockquote'], 
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      ['link', 'clean']
    ],
  };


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
      data.append('date_actu', formData.date_actu);
      data.append('image', imageFile);
  
      try {
        await actualiteService.create(data);
        alert("actualité créée avec succès !");
        navigate("/admin/actualites");
      } catch (error) {
          console.error("Erreur API :", error);
          alert("Une erreur est survenue lors de l'envoi.");
      } finally {
        setIsSubmitting(false);
      }
  };

  return (
    <div className="space-y-8 font-sans pb-20">
      
      {/* --- HEADER  --- */}
      <AdminPageHeader 
        titre="Créer une"
        soustitre="Actualité"
        lien={[{ label: "Actualité", path: "/admin/actualites" }]}
        currentPage="Nouvel Article"
      />

      
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer"
      >
        <ArrowLeft size={20} /> Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        {/* --- COLONNE GAUCHE  --- */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl  shadow-green-200  border-(--primary-color) border shadow-lg borderspace-y-8">
            
            {/* Champ Titre */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Titre de l'article *</label>
              <input 
                type="text"
                name="titre"
                value={formData.titre}
                required
                placeholder="Ex: Lancement du nouveau service Agribanking..."
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-lg font-bold text-gray-800"
                onChange={handleChange}
              />
            </div>

            {/* Champ Contenu  */}
           <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Corps de l'article *</label>
            <div className="bg-white rounded-xl overflow-hidden border border-gray-100">
              <ReactQuill 
                theme="snow"
                value={formData.description}
                onChange={handleEditorChange}
                modules={modules}
                placeholder="Rédigez votre contenu ici... Utilisez le bouton 'quote' pour les citations."
                className="min-h-75"
              />
            </div>
          </div>
          </div>
        </div>

        {/* ---  COLONNE DROITE  --- */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-2xl border shadow-green-200  border-(--primary-color) shadow-lg space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2 ">
              <ImageIcon size={18} className="text-[#2A8A42]" /> Image à la une
            </h3>
            
            <div className="relative group cursor-pointer ">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
              />
              <div className={`aspect-video rounded-2xl border-2 border-dashed  border-gray-100 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-[#2A8A42]/30 ${previewImage ? 'p-0' : 'p-6 bg-gray-50'}`}>
                {previewImage ? (
                  <img src={previewImage} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                  <>
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-gray-300 mb-3 shadow-sm">
                       <Plus size={24} />
                    </div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase text-center">Cliquez pour ajouter un visuel</p>
                  </>
                )}
              </div>
            </div>
          </div>

          
          <div className="bg-white p-8  rounded-2xl border shadow-green-200  border-(--primary-color) shadow-lg  space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Tag size={18} className="text-[#862333]" /> Paramètres
            </h3>

            <div className="space-y-4">

              {/* Date */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Date de publication</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                  <input 
                    type="date" 
                    name="date_actu"
                    value={formData.date_actu}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none"
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="space-y-1.5 ">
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
          <button 
            type="submit"
            className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-(--font-bange-main) text-sm uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-3"
          >
            {isSubmitting ? "Envoi..." : "Publier l'article"} <Send size={18} />
          </button>
        </aside>

      </form>
    </div>
  );
}
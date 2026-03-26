import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, Tag, Calendar, Send, Plus, RefreshCcw } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { actualiteService } from '../../../api/actualite';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import Loader from '../../../views/components/partials/Loader';
/**
 * @page UpdateArticle
 * @description Formulaire de modification d'une actualité existante.
 */
export default function UpdateArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    date_actu: '',
    status: 'actif',
  });

  const PubURL = "http://localhost:8000";

  // 1. CHARGEMENT DES DONNÉES EXISTANTES
  useEffect(() => {
    if (id) {
      actualiteService.getOne(Number(id))
        .then(data => {
          setFormData({
            titre: data.titre || '',
            description: data.description || '',
            date_actu: data.date_actu || '',
            status: data.status || 'actif',
          });
          
          if (data.image) {
            setPreviewImage(data.image.startsWith('http') ? data.image : `${PubURL}${data.image}`);
          }
          setLoading(false);
        })
        .catch(err => {
          console.error("Erreur de récupération:", err);
          setLoading(false);
        });
    }
  }, [id]);

  // Configuration de la barre d'outils Quill
  const modules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'blockquote'], 
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      ['link', 'clean']
    ],
  };

  const handleEditorChange = (content: string) => {
    setFormData(prev => ({ ...prev, description: content }));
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
    setIsSubmitting(true);
  
    const data = new FormData();
    data.append('titre', formData.titre);
    data.append('description', formData.description);
    data.append('status', formData.status);
    data.append('date_actu', formData.date_actu);
    
    // On n'ajoute l'image que si elle a été changée
    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      await actualiteService.update(Number(id), data);
      alert("Article mis à jour avec succès !");
      navigate("/admin/actualites");
    } catch (error) {
        console.error("Erreur API :", error);
        alert("Une erreur est survenue lors de la mise à jour.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 font-sans pb-20">
      
      <AdminPageHeader 
        titre="Modifier"
        soustitre="l'Actualité"
        lien={[{ label: "Actualités", path: "/admin/actualites" }]}
        currentPage={`Édition #${id}`}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
        Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        {/* COLONNE GAUCHE : CONTENU */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl border-(--primary-color) border shadow-lg space-y-8">
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Titre de l'article *</label>
              <input 
                type="text"
                name="titre"
                value={formData.titre}
                required
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-lg font-bold text-gray-800"
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Corps de l'article *</label>
              <div className="bg-white rounded-xl overflow-hidden border border-gray-100">
                <ReactQuill 
                  theme="snow"
                  value={formData.description}
                  onChange={handleEditorChange}
                  modules={modules}
                  className="min-h-75"
                />
              </div>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : PARAMÈTRES */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Bloc Image */}
          <div className="bg-white p-8 rounded-2xl border shadow-lg space-y-6">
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
              <div className={`aspect-video rounded-2xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-[#2A8A42]/30 ${previewImage ? 'p-0' : 'p-6 bg-gray-50'}`}>
                {previewImage ? (
                  <img src={previewImage} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                  <Plus size={24} className="text-gray-300" />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">Changer l'image</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bloc Paramètres */}
          <div className="bg-white p-8 rounded-2xl border border-(--primary-color) shadow-lg space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Tag size={18} className="text-[#862333]" /> Configuration
            </h3>

            <div className="space-y-4">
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

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Statut</label>
                <select 
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none cursor-pointer focus:ring-2 focus:ring-[#2A8A42]/10"
                >
                  <option value="actif">Actif (En ligne)</option>
                  <option value="inactif">Inactif (Brouillon)</option>
                </select>
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl hover:bg-[#237035] active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-3 disabled:bg-gray-300"
          >
            {isSubmitting ? (
              <>
                <RefreshCcw className="animate-spin" size={18} />
                Mise à jour...
              </>
            ) : (
              <>
                <Send size={18} />
                Mettre à jour l'article
              </>
            )}
          </button>
        </aside>

      </form>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, Tag, Send, RefreshCcw } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { bannerService } from '../../../api/banner';
import Loader from '../../../views/components/partials/Loader';

export default function UpdateBanniere() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    type: 'caroussel',
    page: 'home',
    soustitre: '',
    titre: '',
    description: '',
    ordre: 1,
    status: 'actif'
  });

  const PubURL = "http://localhost:8000";

  // 1. CHARGEMENT DES DONNÉES EXISTANTES
  useEffect(() => {
    if (id) {
      bannerService.getOne(id)
        .then(data => {
          setFormData({
            type: data.type || 'caroussel',
            page: data.page || 'home',
            soustitre: data.soustitre || '',
            titre: data.titre || '',
            description: data.description || '',
            ordre: data.ordre || 1,
            status: data.status || 'actif'
          });
          if (data.image) {
            setPreviewImage(`${PubURL}${data.image}`);
          }
          setLoading(false);
        })
        .catch(err => {
          console.error("Erreur chargement bannière:", err);
          setLoading(false);
        });
    }
  }, [id]);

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
    data.append('soustitre', formData.soustitre);
    data.append('description', formData.description);
    data.append('type', formData.type);
    data.append('page', formData.page);
    data.append('ordre', String(formData.ordre));
    data.append('status', formData.status);
    
    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      await bannerService.update(id!, data);
      alert("Bannière mise à jour avec succès !");
      navigate("/admin/bannieres");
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
        titre="Modifier la"
        soustitre="Bannière"
        lien={[{ label: "Bannières", path: "/admin/bannieres" }]}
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
        
        {/* COLONNE GAUCHE */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl border-(--primary-color) border shadow-lg space-y-8">
            
            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Titre de la bannière *</label>
              <input 
                type="text"
                name="titre"
                value={formData.titre}
                required
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm text-gray-800 font-bold"
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Sous-Titre *</label>
              <input 
                type="text"
                name="soustitre"
                value={formData.soustitre}
                required
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm text-gray-800"
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Description *</label>
              <textarea 
                name="description"
                value={formData.description}
                rows={8}
                required
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-medium text-gray-600 leading-relaxed resize-none shadow-inner"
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
              <ImageIcon size={18} className="text-[#2A8A42]" /> Visuel Actuel
            </h3>
            <div className="relative group cursor-pointer">
              <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer" />
              <div className={`aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden transition-all ${previewImage ? 'p-0 border-transparent' : 'bg-gray-50 border-gray-200'}`}>
                {previewImage ? (
                    <img src={previewImage} className="w-full h-full object-cover" alt="Bannière" />
                ) : (
                    <RefreshCcw size={24} className="text-gray-300" />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">Modifier l'image</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bloc Paramètres */}
          <div className="bg-white p-8 rounded-2xl border shadow-lg space-y-6">
            <h3 className="text-sm font-black uppercase flex items-center gap-2">
              <Tag size={18} className="text-[#862333]" /> Configuration
            </h3>

            <div className="space-y-4">
                <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">Type d'affichage</label>
                    <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs outline-none">
                        <option value="caroussel">Carrousel (Accueil)</option>
                        <option value="static">Statique (Pages)</option>
                    </select>
                </div>

                <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">Page ciblée</label>
                    <select name="page" value={formData.page} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs outline-none">                           
                        <option value="home">Home</option>
                        <option value="contact">Contact</option>
                        <option value="faq">Faq</option>
                        <option value="mission">Mission & Valeurs</option>
                        <option value="agence">Nos Agences</option>
                        <option value="carte">Nos Cartes</option>
                    </select>
                </div>

                <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">Ordre d'affichage</label>
                    <input type="number" name="ordre" value={formData.ordre} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs outline-none" onChange={handleChange} />
                </div>

                <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-400">Statut</label>
                    <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs outline-none">
                        <option value="actif">Actif</option>
                        <option value="inactif">Inactif</option>
                    </select>
                </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl hover:bg-[#237035] transition-all flex items-center justify-center gap-3 disabled:bg-gray-300"
          >
            {isSubmitting ? "Mise à jour..." : "Enregistrer les modifications"} 
            <Send size={18} />
          </button>
        </aside>
      </form>
    </div>
  );
}
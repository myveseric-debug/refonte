import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, Image as ImageIcon, Tag, Send, Plus, 
  Trash2, List, LayoutGrid, RefreshCcw, Info 
} from 'lucide-react';
import AdminPageHeader from '../../../components/PageHeader';
import { partenairesService } from '../../../../api/partenaire';
import { categoriePartenaireService } from '../../../../api/Categoriepartenaire';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import Loader from '../../../../views/components/partials/Loader';
import type { CategoriePartenaire } from '../../../../data/users/service/transfersData';

export default function UpdatePartenaire() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const [categories, setCategories] = useState<CategoriePartenaire[]>([]);
  const [details, setDetails] = useState<{ libelle: string; valeur: string }[]>([]);

  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    icone_nom: '',
    categorie_id: '', 
    type_affichage: 'LOGO_UNIQUEMENT',
    introduction: '',
    texte_pied_page: '',
    couleur: '#2A8A42',
    status: 'actif',
  });

  const BaseURL = "http://localhost:8000";

  // 1. CHARGEMENT DES DONNÉES (Catégories + Partenaire spécifique)
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Charger les catégories pour le select
        const catRes = await categoriePartenaireService.getAll();
        setCategories(Array.isArray(catRes) ? catRes : (catRes.categories || []));

        // Charger les infos du partenaire
        if (id) {
          const response = await partenairesService.getOne(Number(id));
          const p = response.partenaire || response;

          setFormData({
            nom: p.nom || '',
            description: p.description || '',
            icone_nom: p.icone_nom || '',
            categorie_id: String(p.categorie_id) || '',
            type_affichage: p.type_affichage || 'LOGO_UNIQUEMENT',
            introduction: p.introduction || '',
            texte_pied_page: p.texte_pied_page || '',
            couleur: p.couleur || '#2A8A42',
            status: p.status || 'actif',
          });

          if (p.liste_details) {
            setDetails(p.liste_details);
          }

          if (p.logo) {
            setPreviewImage(p.logo.startsWith('http') ? p.logo : `${BaseURL}${p.logo}`);
          }
        }
      } catch (err) {
        console.error("Erreur chargement partenaire:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEditorChange = (content: string) => {
    setFormData(prev => ({ ...prev, description: content }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  // Détails dynamiques
  const addDetail = () => setDetails([...details, { libelle: '', valeur: '' }]);
  const removeDetail = (index: number) => setDetails(details.filter((_, i) => i !== index));
  const handleDetailChange = (index: number, field: 'libelle' | 'valeur', value: string) => {
    const newDetails = [...details];
    newDetails[index][field] = value;
    setDetails(newDetails);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const data = new FormData();
    data.append('nom', formData.nom);
    data.append('categorie_id', formData.categorie_id);
    data.append('type_affichage', formData.type_affichage);
    data.append('description', formData.description);
    data.append('introduction', formData.introduction);
    data.append('status', formData.status);
    data.append('couleur', formData.couleur);
    data.append('icone_nom', formData.icone_nom);
    data.append('texte_pied_page', formData.texte_pied_page); 
    data.append('liste_details', JSON.stringify(details));

    if (imageFile) {
      data.append('logo', imageFile);
    }

    try {
      await partenairesService.update(Number(id), data);
      alert("Partenaire mis à jour !");
      navigate("/admin/partenaires");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la mise à jour.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader 
        titre="Modifier le" 
        soustitre="Partenaire" 
        lien={[{ label: "Partenaires", path: "/admin/partenaires" }]} 
        currentPage={`Édition : ${formData.nom}`} 
      />

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] font-bold text-[11px] uppercase tracking-widest cursor-pointer group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        {/* COLONNE GAUCHE */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl border border-[#2A8A42]/10 shadow-lg space-y-8">
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                    <Tag size={12} /> Nom du Partenaire *
                </label>
                <input type="text" name="nom" value={formData.nom} required onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 transition-all outline-none text-sm font-bold text-gray-800" />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                    <LayoutGrid size={12} /> Catégorie *
                </label>
                <select name="categorie_id" value={formData.categorie_id} required onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 outline-none text-sm font-bold text-gray-700 cursor-pointer">
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.intitule}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest ml-2 text-[#2A8A42]">Phrase d'introduction</label>
              <textarea name="introduction" rows={2} value={formData.introduction} onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 outline-none text-sm font-medium text-gray-600 resize-none shadow-inner" />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Description détaillée (HTML)</label>
              <div className="bg-white rounded-xl overflow-hidden border border-gray-100">
                <ReactQuill theme="snow" value={formData.description} onChange={handleEditorChange} className="min-h-60" />
              </div>
            </div>

            {/* LISTE DYNAMIQUE */}
            <div className="pt-8 border-t border-gray-100 space-y-5">
               <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                    <List size={14} className="text-[#2A8A42]" /> Détails techniques
                  </label>
                  <button type="button" onClick={addDetail} className="text-[9px] bg-[#2A8A42] text-white px-4 py-2 rounded-full font-bold uppercase tracking-widest hover:bg-[#1e632f] transition-all flex items-center gap-1">
                    <Plus size={14} /> Ajouter
                  </button>
               </div>

               <div className="space-y-3">
                  {details.map((detail, index) => (
                    <div key={index} className="flex gap-3">
                      <input type="text" placeholder="ex: RIB" value={detail.libelle} onChange={(e) => handleDetailChange(index, 'libelle', e.target.value)} className="flex-1 px-4 py-3 bg-gray-50 rounded-xl text-xs font-bold outline-none border-transparent focus:border-[#2A8A42]/20 shadow-inner" />
                      <input type="text" placeholder="valeur" value={detail.valeur} onChange={(e) => handleDetailChange(index, 'valeur', e.target.value)} className="flex-1 px-4 py-3 bg-gray-50 rounded-xl text-xs font-bold outline-none border-transparent focus:border-[#2A8A42]/20 shadow-inner" />
                      <button type="button" onClick={() => removeDetail(index)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-2xl border shadow-lg border-[#2A8A42]/10 space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2 ">
              <ImageIcon size={18} className="text-[#2A8A42]" /> Logo Actuel
            </h3>
            <div className="relative group cursor-pointer">
              <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer" />
              <div className={`aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden transition-all ${previewImage ? 'p-0 border-transparent' : 'bg-gray-50 border-gray-100'}`}>
                {previewImage ? (
                    <img src={previewImage} className="w-full h-full object-contain p-4 bg-white" alt="Logo" />
                ) : (
                    <ImageIcon size={32} className="text-gray-300" />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">Changer le logo</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border shadow-lg border-[#2A8A42]/10 space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Info size={18} className="text-[#862333]" /> Configuration
            </h3>

            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Type d'affichage</label>
                <select name="type_affichage" value={formData.type_affichage} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700">
                  <option value="LOGO_UNIQUEMENT">Grille de logos</option>
                  <option value="COMPLET">Fiche détaillée</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Icône (Lucide)</label>
                <input type="text" name="icone_nom" value={formData.icone_nom} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs" />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Statut Visibilité</label>
                <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-[#2A8A42]">
                  <option value="actif">Actif (Public)</option>
                  <option value="inactif">Inactif (Masqué)</option>
                </select>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl hover:bg-[#237035] transition-all flex items-center justify-center gap-3 disabled:bg-gray-300">
                {isSubmitting ? <RefreshCcw className="animate-spin" size={18} /> : <Send size={18} />}
                {isSubmitting ? "Traitement..." : "Mettre à jour"}
              </button>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
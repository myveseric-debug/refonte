import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, Send, Award, User, ShieldCheck, RefreshCcw } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import Select, { type SingleValue } from 'react-select';
import { gouvernanceService } from '../../../api/gouvernance';
import Loader from '../../../views/components/partials/Loader';

interface CategoryOption {
  value: string;
  label: string;
}

export default function UpdateGouvernance() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  const CategorieOptions: CategoryOption[] = [
    { value: 'conseil', label: "Conseil d'Administration (PCA & Membres)" },
    { value: 'direction', label: "Direction Générale (DG & DGA)" },
    { value: 'services', label: "Directeurs des Services" },
  ];

  const [formData, setFormData] = useState({
    nom: '',
    role: '',
    hierarchy: 1,
    status: "actif",
    categorie: 'conseil',
  });

  const PubURL = "http://localhost:8000";

  // 1. CHARGEMENT DES DONNÉES EXISTANTES
  useEffect(() => {
    if (id) {
      gouvernanceService.getOne(Number(id))
        .then(data => {
          setFormData({
            nom: data.nom || '',
            role: data.role || '',
            hierarchy: data.hierarchy || 1,
            status: data.status || 'actif',
            categorie: data.categorie || 'conseil',
          });
          
          if (data.image) {
            setPreviewImage(data.image.startsWith('http') ? data.image : `${PubURL}${data.image}`);
          }
          setLoading(false);
        })
        .catch(err => {
          console.error("Erreur chargement membre:", err);
          setLoading(false);
        });
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name === 'hierarchy' ? parseInt(value) || 1 : value 
    }));
  };

  const handleSelectChange = (selectedOption: SingleValue<CategoryOption>) => {
    if (selectedOption) {
      setFormData(prev => ({ ...prev, categorie: selectedOption.value }));
    }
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
    data.append('nom', formData.nom);
    data.append('role', formData.role);
    data.append('hierarchy', String(formData.hierarchy));
    data.append('status', formData.status);
    data.append('categorie', formData.categorie);
    
    // On n'envoie la nouvelle image que si elle a été modifiée
    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      await gouvernanceService.update(Number(id), data);
      alert("Profil mis à jour avec succès !");
      navigate("/admin/gouvernance");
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
        soustitre="Membre de Direction"
        lien={[{ label: "Gouvernance", path: "/admin/gouvernance" }]}
        currentPage={`Édition : ${formData.nom}`}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
        Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        {/* COLONNE GAUCHE (Infos) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-xl border border-[#2A8A42]/20 shadow-xl space-y-8">
            
            <div className="space-y-3">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                <User size={14} /> Nom complet du dirigeant *
              </label>
              <input type="text" name="nom" required value={formData.nom} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none text-sm font-bold text-gray-800 focus:bg-white transition-all" onChange={handleChange} />
            </div>

            <div className="space-y-3">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2">Titre / Fonction officielle *</label>
              <textarea name="role" rows={2} required value={formData.role} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none text-sm font-medium text-gray-600 resize-none focus:bg-white transition-all" onChange={handleChange} />
            </div>

            <div className="space-y-3">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2">Organe de rattachement *</label>
              <Select
                options={CategorieOptions}
                value={CategorieOptions.find(opt => opt.value === formData.categorie)}
                placeholder="Sélectionnez l'instance..."
                onChange={handleSelectChange}
                isSearchable={false}
                styles={{ control: (base) => ({ ...base, borderRadius: '1rem', border: 'none', backgroundColor: '#f9fafb', padding: '5px' }) }}
              />
            </div>

            <div className="space-y-3">
               <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2 flex justify-between">
                  Ordre d'affichage (Priorité)
                  <span className="text-[#2A8A42] font-black uppercase">Niveau actuel : {formData.hierarchy}</span>
                </label>
                <div className="relative">
                  <Award className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                  <input type="number" name="hierarchy" min="1" value={formData.hierarchy} className="w-full pl-14 pr-6 py-4 bg-gray-50 border-none rounded-2xl font-bold text-sm" onChange={handleChange} />
                </div>
                
                <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100 space-y-2">
                    <p className="text-[10px] text-blue-800 font-bold uppercase flex items-center gap-2">
                        <ShieldCheck size={12}/> Guide de classement :
                    </p>
                    <ul className="text-[10px] text-blue-600 space-y-1 font-medium">
                        {formData.categorie === 'conseil' && <li>• <strong>Rang 1 :</strong> Le PCA | <strong>Rang 2+ :</strong> Membres</li>}
                        {formData.categorie === 'direction' && <li>• <strong>Rang 1 :</strong> Le DG | <strong>Rang 2 :</strong> Les DGA</li>}
                        {formData.categorie === 'services' && <li>• Classez par importance stratégique ou ordre alphabétique.</li>}
                    </ul>
                </div>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE (Visuel & Actions) */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-[#2A8A42]/20 shadow-lg space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <ImageIcon size={18} className="text-[#2A8A42]" /> Photo portrait
            </h3>
            <div className="relative group cursor-pointer">
              <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer" />
              <div className={`aspect-3/4 rounded-2xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-[#2A8A42]/30 ${previewImage ? 'p-0' : 'p-6 bg-gray-50'}`}>
                {previewImage ? (
                  <img src={previewImage} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                    <User size={48} className="text-gray-200" />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">Changer la photo</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#2A8A42]/20 shadow-lg space-y-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#862333]" /> Statut du profil
            </h3>
            <select 
                name="status" 
                value={formData.status} 
                onChange={handleChange} 
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs uppercase outline-none cursor-pointer focus:ring-2 focus:ring-[#2A8A42]/10"
            >
                <option value="actif">Actif (Visible)</option>
                <option value="inactif">Inactif (Masqué)</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full py-5 bg-[#2A8A42] text-white rounded-2xl font-bold text-xs uppercase tracking-widest shadow-xl hover:bg-[#1e632f] transition-all flex items-center justify-center gap-3 cursor-pointer disabled:bg-gray-300"
          >
            {isSubmitting ? <RefreshCcw className="animate-spin" size={18} /> : <Send size={18} />}
            {isSubmitting ? "Mise à jour..." : "Enregistrer les modifications"}
          </button>
        </aside>

      </form>
    </div>
  );
}
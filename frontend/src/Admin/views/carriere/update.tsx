import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Send, MapPin, Building, Briefcase, RefreshCcw } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { carriereService } from '../../../api/carriere';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import Loader from '../../../views/components/partials/Loader';

/**
 * @page UpdateCarriere
 * @description Formulaire de modification d'une offre d'emploi existante
 */
export default function UpdateCarriere() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    titre: '',
    departement: '', 
    description: '',
    adresse: '',
    type: '',
    date_limite: '',
    status: 'actif'
  });

  // 1. CHARGEMENT DES DONNÉES EXISTANTES
  useEffect(() => {
    if (id) {
      carriereService.getOne(Number(id))
        .then(data => {
          const job = data.carriere || data;
          setFormData({
            titre: job.titre || '',
            departement: job.departement || '',
            description: job.description || '',
            adresse: job.adresse || '',
            type: job.type || 'CDI',
            date_limite: job.date_limite || '',
            status: job.status || 'actif'
          });
          setLoading(false);
        })
        .catch(err => {
          console.error("Erreur chargement offre:", err);
          setLoading(false);
        });
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDescriptionChange = (content: string) => {
    setFormData(prev => ({ ...prev, description: content }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || formData.description === '<p><br></p>') {
        alert("La description de l'offre est obligatoire.");
        return;
    }

    setIsSubmitting(true);

    const data = new FormData();
    data.append('titre', formData.titre);
    data.append('departement', formData.departement);
    data.append('description', formData.description);
    data.append('adresse', formData.adresse);
    data.append('type', formData.type);
    data.append('date_limite', formData.date_limite);
    data.append('status', formData.status);    
    data.append('_method', 'PUT');

    try {
      await carriereService.update(Number(id), data);
      alert("Offre d'emploi mise à jour avec succès !");
      navigate("/admin/carrieres");
    } catch (error) {
      console.error("Erreur API :", error);
      alert("Erreur lors de la mise à jour de l'offre.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      ['link', 'clean']
    ],
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 font-sans pb-20">
      
      <AdminPageHeader 
        titre="Modifier l'offre"
        soustitre="Gestion Recrutement"
        lien={[{ label: "Carrières", path: "/admin/carriere" }]}
        currentPage={`Édition : ${formData.titre}`}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
        Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        {/* --- COLONNE GAUCHE : CONTENU PRINCIPAL --- */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-green-200 border border-[#2A8A42]/20 shadow-lg space-y-8">
            
            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                <Briefcase size={14} /> Intitulé du poste <span className='text-red-600'>*</span>
              </label>
              <input 
                type="text"
                name="titre"
                value={formData.titre}
                required
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm font-bold text-gray-800 shadow-inner"
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2">Missions & Profil recherché <span className='text-red-600'>*</span></label>
              <div className="rounded-xl overflow-hidden border border-gray-100 bg-gray-50 shadow-inner">
                <ReactQuill 
                  theme="snow"
                  value={formData.description}
                  onChange={handleDescriptionChange}
                  modules={modules}
                  className="bg-white min-h-87.5"
                />
              </div>
            </div>
          </div>
        </div>

        {/* --- COLONNE DROITE : PARAMÈTRES --- */}
        <aside className="lg:col-span-4 space-y-6">

          <div className="bg-white p-8 rounded-2xl border border-[#2A8A42]/20 shadow-green-200 shadow-lg space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2 border-b border-gray-50 pb-4">
              <Building size={18} className="text-[#862333]" /> Configuration
            </h3>

            <div className="space-y-5">
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Direction</label>
                <select 
                  name="departement" 
                  value={formData.departement} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs outline-none focus:ring-2 focus:ring-[#2A8A42]/10 shadow-inner"
                >
                  <option value="Direction de l'Exploitation">Direction de l'Exploitation</option>
                  <option value="Direction des Systèmes d'Information">Direction des Systèmes d'Information</option>
                  <option value="Ressources Humaines">Ressources Humaines</option>
                  <option value="Audit & Contrôle Interne">Audit & Contrôle Interne</option>
                  <option value="Marketing & Communication">Marketing & Communication</option>
                  <option value="Risques & Conformité">Risques & Conformité</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Type de contrat</label>
                <select 
                  name="type" 
                  value={formData.type} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs outline-none shadow-inner"
                >
                  <option value="CDI">CDI</option>
                  <option value="CDD">CDD</option>
                  <option value="Stage">Stage</option>
                  <option value="Consultance">Consultance</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Lieu</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                  <input 
                    type="text" 
                    name="adresse"
                    value={formData.adresse}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none shadow-inner"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Date limite</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                  <input 
                    type="date" 
                    name="date_limite"
                    value={formData.date_limite}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none shadow-inner"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Statut d'affichage</label>
                <select 
                  name="status" 
                  value={formData.status} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs outline-none text-[#2A8A42] shadow-inner"
                >
                  <option value="actif">Publié (En ligne)</option>
                  <option value="inactif">Brouillon (Masqué)</option>
                </select>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full py-5 bg-[#2A8A42] text-white rounded-2xl font-bold text-xs uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer disabled:bg-gray-300"
          >
            {isSubmitting ? <RefreshCcw className="animate-spin" size={18} /> : <Send size={18} />}
            {isSubmitting ? "Mise à jour..." : "Enregistrer les modifications"} 
          </button>
        </aside>

      </form>
    </div>
  );
}
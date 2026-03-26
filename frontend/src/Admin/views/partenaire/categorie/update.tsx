import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send, RefreshCcw, Tag, ShieldCheck } from 'lucide-react';
import AdminPageHeader from '../../../components/PageHeader';
import { categoriePartenaireService } from '../../../../api/Categoriepartenaire';
import Loader from '../../../../views/components/partials/Loader';

/**
 * @page UpdatePartnerCategory
 * @description Formulaire de modification d'une catégorie de partenaires.
 */
export default function UpdatePartnerCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    intitule: '',
    status: 'actif'
  });

  // 1. CHARGEMENT DES DONNÉES EXISTANTES
  useEffect(() => {
    if (id) {
      categoriePartenaireService.getOne(Number(id))
        .then(data => {
          const cat = data.categorie || data;
          setFormData({
            intitule: cat.intitule || '',
            status: cat.status || 'actif'
          });
          setLoading(false);
        })
        .catch(err => {
          console.error("Erreur récupération catégorie:", err);
          setLoading(false);
        });
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // --- CONSTRUCTION DU FORMDATA ---
    const data = new FormData();
    data.append('intitule', formData.intitule);
    data.append('status', formData.status);
    
    // Le service gère l'ajout du _method: PUT pour Laravel

    try {
      await categoriePartenaireService.update(Number(id), data);
      alert("Catégorie mise à jour avec succès !");
      navigate("/admin/categorie_partenaire");
    } catch (error) {
      console.error("Erreur API :", error);
      alert("Une erreur est survenue lors de la mise à jour.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader/>;

  return (
    <div className="space-y-8 font-sans pb-20">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Modifier la"
        soustitre="Catégorie"
        lien={[{ label: "Catégories", path: "/admin/categorie_partenaire" }]}
        currentPage={`Édition : ${formData.intitule}`}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
        Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
            
            {/* COLONNE GAUCHE (8/12) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white p-8 md:p-12 rounded-2xl border border-(--primary-color) shadow-lg space-y-8">
                  
                  {/* Champ Intitule */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                      <Tag size={14} className="text-[#2A8A42]" /> Libellé de la catégorie <span className='text-red-600'>*</span>
                    </label>
                    <input 
                        type="text"
                        name="intitule"
                        value={formData.intitule}
                        required
                        className="w-full px-6 py-4 bg-gray-50 border border-green-100 rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm font-bold text-gray-800 shadow-inner"
                        onChange={handleChange}
                    />
                  </div>

                  <p className="text-[10px] text-gray-400 italic ml-2">
                    Note : Ce libellé sera utilisé pour regrouper les partenaires sur le site public.
                  </p>
              </div>
            </div>

            {/* COLONNE DROITE (4/12) */}
            <aside className="lg:col-span-4 space-y-6">
              
              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg space-y-6">
                <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck size={18} className="text-[#862333]" /> Visibilité
                </h3>

                <div className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Statut actuel</label>
                        <select 
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none cursor-pointer focus:ring-2 focus:ring-[#2A8A42]/10"
                        >
                            <option value="actif">Actif (Visible)</option>
                            <option value="inactif">Inactif (Masqué)</option>
                        </select>
                    </div>
                </div>
              </div>

              {/* BOUTON DE VALIDATION */}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 active:scale-95 disabled:bg-gray-400 transition-all cursor-pointer flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                    <>
                        <RefreshCcw className="animate-spin" size={18} />
                        Mise à jour...
                    </>
                ) : (
                    <>
                        <Send size={18} />
                        Mettre à jour
                    </>
                )}
              </button>
              
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <p className="text-[9px] text-blue-600 font-bold leading-tight">
                    INFO : ID Système #CAT-{id}. Les modifications impactent tous les partenaires liés à cette catégorie.
                </p>
              </div>
            </aside>
      </form>
    </div>
  );
}
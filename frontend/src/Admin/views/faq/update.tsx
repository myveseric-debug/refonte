import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send, HelpCircle, MessageSquare, Tag, RefreshCcw } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { faqService } from '../../../api/faq';
import Loader from '../../../views/components/partials/Loader';

export default function UpdateFaq() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    question: '',
    reponse: '',
    status: 'actif'
  });

  // 1. CHARGEMENT DES DONNÉES EXISTANTES
  useEffect(() => {
    if (id) {
      faqService.getOne(Number(id))
        .then(data => {
          setFormData({
            question: data.question || '',
            reponse: data.reponse || '',
            status: data.status || 'actif'
          });
         setTimeout(()=>setLoading(false),1)
        })
        .catch(err => {
          console.error("Erreur de récupération :", err);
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

    const data = new FormData();
    data.append('question', formData.question);
    data.append('reponse', formData.reponse);
    data.append('status', formData.status);
    

    try {
      await faqService.update(Number(id), data);
      alert("La question a été mise à jour avec succès !");
      navigate("/admin/faq");
    } catch (error) {
      console.error("Erreur API :", error);
      alert("Erreur lors de la mise à jour de la question.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 font-sans pb-20">
      
      <AdminPageHeader 
        titre="Modifier la"
        soustitre="Question FAQ"
        lien={[{ label: "FAQ", path: "/admin/faq" }]}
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
              <div className="bg-white p-8 md:p-12 rounded-2xl border border-(--primary-color) shadow-lg space-y-8">
                  
                  {/* Champ Question */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                      <HelpCircle size={14} className="text-[#2A8A42]" /> La Question <span className='text-red-600'>*</span>
                    </label>
                    <input 
                        type="text"
                        name="question"
                        value={formData.question}
                        required
                        className="w-full px-6 py-4 bg-gray-50 border border-green-50 rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm font-bold text-gray-800"
                        onChange={handleChange}
                    />
                  </div>

                  {/* Champ Réponse */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                      <MessageSquare size={14} className="text-[#2A8A42]" /> La Réponse détaillée <span className='text-red-600'>*</span>
                    </label>
                    <textarea 
                        name="reponse"
                        rows={12}
                        required
                        value={formData.reponse}
                        className="w-full px-8 py-6 bg-gray-50 border border-green-50 rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-medium text-gray-600 leading-relaxed resize-none shadow-inner"
                        onChange={handleChange}
                    ></textarea>
                  </div>
              </div>
            </div>

            {/* COLONNE DROITE : PARAMÈTRES */}
            <aside className="lg:col-span-4 space-y-6">
              
              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg space-y-6">
                <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
                  <Tag size={18} className="text-[#2A8A42]" /> Publication
                </h3>

                <div className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">État de visibilité</label>
                        <select 
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none cursor-pointer focus:ring-2 focus:ring-[#2A8A42]/10"
                        >
                            <option value="actif">Actif (Visible en ligne)</option>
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
                        Enregistrer les modifications
                    </>
                )}
              </button>
              
              <p className="text-[10px] text-center text-gray-400 font-medium px-4 leading-relaxed">
                ID Système : <span className="font-bold">#FAQ-{id}</span> <br />
                Toute modification sera appliquée immédiatement sur le site public.
              </p>
            </aside>
      </form>
    </div>
  );
}
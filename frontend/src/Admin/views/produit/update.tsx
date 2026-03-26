import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Tag, RefreshCcw } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { produitService } from '../../../api/produit';

export default function UpdateProduit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    nom: '',
    type: 'COMPTE',
    description: '',
    status: 'actif'
  });

  // 1. CHARGEMENT DES DONNÉES DU PRODUIT
  useEffect(() => {
    const fetchProduit = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const response = await produitService.getOne(Number(id));
        
        // Note : Si ton controller Laravel renvoie { produit: [...] }, 
        // on accède à response.produit, sinon directement à response.
        const data = response.produit || response;

        setFormData({
          nom: data.nom || '',
          type: data.type || 'COMPTE',
          description: data.description || '',
          status: data.status || 'actif'
        });
      } catch (err) {
        console.error("Erreur lors de la récupération du produit:", err);
        alert("Impossible de charger les données du produit.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduit();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Utilisation de FormData pour correspondre à ton service
    const data = new FormData();
    data.append('nom', formData.nom);
    data.append('type', formData.type);
    data.append('description', formData.description);
    data.append('status', formData.status);

    try {
      await produitService.update(Number(id), data);
      alert("Produit mis à jour avec succès !");
      navigate("/admin/produits");
    } catch (error) {
      console.error("Erreur de mise à jour:", error);
      alert("Erreur lors de la mise à jour.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return (
    <div className="p-20 text-center flex flex-col items-center gap-4">
      <RefreshCcw className="animate-spin text-[#2A8A42]" size={40} />
      <p className="font-black text-gray-300 uppercase tracking-[0.3em]">Chargement des données...</p>
    </div>
  );

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader 
        titre="Modifier le"
        soustitre="Produit"
        lien={[{ label: "Catalogue", path: "/admin/produits" }]}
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
        
        {/* COLONNE GAUCHE : FORMULAIRE PRINCIPAL */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl border border-gray-100 shadow-lg space-y-8">
            
            {/* Champ Nom */}
            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">
                Nom du produit <span className='text-red-600'>*</span>
              </label>
              <input 
                type="text" 
                name="nom" 
                required 
                value={formData.nom} 
                onChange={handleChange}
                placeholder="Ex: Carte Visa Platinum"
                className="w-full px-6 py-4 bg-gray-50 border border-green-50 rounded-xl outline-none text-sm text-gray-800 font-bold focus:bg-white focus:ring-4 focus:ring-[#2A8A42]/5 transition-all shadow-sm"
              />
            </div>

            {/* Champ Description */}
            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">
                Description détaillée
              </label>
              <textarea 
                name="description" 
                rows={10} 
                value={formData.description} 
                onChange={handleChange}
                placeholder="Décrivez les avantages et caractéristiques de ce service..."
                className="w-full px-8 py-6 bg-gray-50 border border-green-50 rounded-xl outline-none text-gray-600 font-medium resize-none shadow-inner focus:bg-white focus:ring-4 focus:ring-[#2A8A42]/5 transition-all leading-relaxed"
              ></textarea>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : PARAMÈTRES */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg space-y-6">
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <Tag size={16} className="text-[#2A8A42]" /> Classification & Statut
            </h3>
            
            <div className="space-y-4">
              {/* Type de produit */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Type de produit</label>
                <select 
                  name="type" 
                  value={formData.type} 
                  onChange={handleChange} 
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-black text-xs text-gray-700 outline-none cursor-pointer focus:ring-2 focus:ring-[#2A8A42]/10"
                >
                  <option value="COMPTE">Compte Bancaire</option>
                  <option value="CARTE">Carte Monétique</option>
                  <option value="SERVICE">Service Digital</option>
                </select>
              </div>

              {/* Statut */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Visibilité publique</label>
                <select 
                  name="status" 
                  value={formData.status} 
                  onChange={handleChange} 
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-black text-xs text-gray-700 outline-none cursor-pointer focus:ring-2 focus:ring-[#2A8A42]/10"
                >
                  <option value="actif">Actif (Visible)</option>
                  <option value="inactif">Inactif (Masqué)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bouton d'action */}
          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 active:scale-95 disabled:bg-gray-400 transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <RefreshCcw className="animate-spin" size={18} />
                Traitement...
              </>
            ) : (
              <>
                <Send size={18} />
                Mettre à jour le produit
              </>
            )}
          </button>

          <p className="text-[10px] text-center text-gray-400 font-medium">
            Dernière modification : {new Date().toLocaleDateString()}
          </p>
        </aside>

      </form>
    </div>
  );
}
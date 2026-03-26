import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Tag } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { produitService } from '../../../api/produit';

export default function AddProduit() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    type: 'COMPTE',
    description: '',
    status: 'actif'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const data = new FormData();
    data.append('nom', formData.nom);
    data.append('type', formData.type);
    data.append('description', formData.description);
    data.append('status', formData.status);

    try {
      await produitService.create(data);
      alert("Produit créé avec succès !");
      navigate("/admin/produits");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la création.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader 
        titre="Ajouter un"
        soustitre="Produit"
        lien={[{ label: "Catalogue", path: "/admin/produits" }]}
        currentPage="Nouveau Produit"
      />

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer">
        <ArrowLeft size={20} /> Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl border border-gray-100 shadow-lg space-y-8">
            {/* Nom */}
            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Nom du produit <span className='text-red-600'>*</span></label>
              <input 
                type="text" name="nom" required value={formData.nom} onChange={handleChange}
                placeholder="Ex: Carte Visa Platinum..."
                className="w-full px-6 py-4 bg-gray-50 border border-green-100 rounded-xl outline-none text-sm text-gray-800 focus:bg-white transition-all"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Description du service</label>
              <textarea 
                name="description" rows={8} value={formData.description} onChange={handleChange}
                placeholder="Détails du produit..."
                className="w-full px-8 py-6 bg-gray-50 border border-green-100 rounded-xl outline-none text-gray-600 font-medium resize-none shadow-inner focus:bg-white transition-all"
              ></textarea>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg space-y-6">
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2"><Tag size={16} /> Classification</h3>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Type de produit</label>
                <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none">
                  <option value="COMPTE">Compte Bancaire</option>
                  <option value="CARTE">Carte Bancaire</option>
                  <option value="SERVICE">Service Digital</option>
                </select>
              </div>
              <div className="space-y-1.5 hidden">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Statut initial</label>
                 <input 
                type="text" name="status" required value={formData.status} onChange={handleChange}
                placeholder="Ex: Carte Visa Platinum..."
                className="w-full px-6 py-4 bg-gray-50 border border-green-100 rounded-xl outline-none text-sm text-gray-800 focus:bg-white transition-all"
              />
              </div>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl hover:bg-[#237035] disabled:bg-gray-400 transition-all flex items-center justify-center gap-3">
            {isSubmitting ? "Création..." : "Enregistrer le produit"} <Send size={18} />
          </button>
        </aside>
      </form>
    </div>
  );
}
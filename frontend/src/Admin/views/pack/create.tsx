import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Tag, Users, FileText, Package } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { packService } from '../../../api/pack';
import { produitService } from '../../../api/produit';
import {type Produit } from '../../../data/users/produit/packagesData';
import Select, {type MultiValue } from 'react-select'; // Import de react-select

// Interface pour les options de React-Select
interface ProductOption {
  value: number;
  label: string;
  type: string;
}

export default function AddPack() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [options, setOptions] = useState<ProductOption[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const [formData, setFormData] = useState({
    nom: '',
    type_client:'PARTICULIER',
    profil: '',
    description: '',
    conditions: '',
    status: 'actif',
    produit_ids: [] as number[]
  });

  useEffect(() => {
    produitService.getAll()
      .then(data => {
        const rawProducts: Produit[] = data.produits || data;
        const formattedOptions = rawProducts.map(p => ({
          value: p.id,
          label: p.nom,
          type: p.type
        }));
        setOptions(formattedOptions);
        setLoadingProducts(false);
      })
      .catch(err => {
        console.error(err);
        setLoadingProducts(false);
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Gestion spécifique pour le Multi-Select
  const handleSelectChange = (selectedOptions: MultiValue<ProductOption>) => {
    const ids = selectedOptions ? selectedOptions.map(option => option.value) : [];
    setFormData(prev => ({ ...prev, produit_ids: ids }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.produit_ids.length === 0) {
        alert("Veuillez sélectionner au moins un produit pour ce package.");
        return;
    }
    
    setIsSubmitting(true);
    const data = new FormData();
    data.append('nom', formData.nom);
    data.append('type_client', formData.type_client);
    data.append('profil', formData.profil);
    data.append('description', formData.description);
    data.append('conditions', formData.conditions);
    data.append('status', formData.status);
    data.append('produit_ids', JSON.stringify(formData.produit_ids));

    try {
      await packService.create(data);
      alert("Package créé avec succès !");
      navigate("/admin/packs");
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
        titre="Créer un"
        soustitre="Package"
        lien={[{ label: "Packages", path: "/admin/packs" }]}
        currentPage="Nouveau Pack"
      />

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer">
        <ArrowLeft size={20} /> Retour
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        {/* COLONNE GAUCHE */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl border  border-(--primary-color)  shadow-lg borderspace-y-8 space-y-8">
            
            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Nom du package *</label>
              <input 
                type="text" name="nom" required value={formData.nom} onChange={handleChange}
                placeholder="Ex: Pack Bange Privilège..."
                className="w-full px-6 py-4 bg-gray-50 border border-green-100 rounded-xl outline-none text-sm font-bold text-gray-800 focus:bg-white transition-all"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2"><Users size={14}/> Profil Cible *</label>
                    <input 
                        type="text" name="profil" required value={formData.profil} onChange={handleChange}
                        placeholder="Ex: Jeunes, Professionnels..."
                        className="w-full px-6 py-4 bg-gray-50 border border-green-100 rounded-xl outline-none text-sm text-gray-800"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Type de client *</label>
                    <select 
                        name="type_client" value={formData.type_client} onChange={handleChange}
                        className="w-full px-6 py-4 bg-gray-50 border border-green-100 rounded-xl outline-none text-sm font-bold text-gray-700"
                    >
                        <option value="PARTICULIER">Particulier</option>
                        <option value="ENTREPRISE">Entreprise</option>
                    </select>
                </div>
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Description commerciale *</label>
              <textarea 
                name="description" rows={4} value={formData.description} onChange={handleChange}
                placeholder="Présentez les avantages du pack..."
                className="w-full px-8 py-6 bg-gray-50 border border-green-100 rounded-xl outline-none text-gray-600 font-medium resize-none shadow-inner"
              ></textarea>
            </div>

            <div className="space-y-2 hidden">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2"><FileText size={14}/> Conditions</label>
              <textarea 
                name="conditions" rows={4} value={formData.conditions} onChange={handleChange}
                className="w-full px-8 py-6 bg-gray-50 border border-green-100 rounded-xl outline-none text-gray-600 font-medium resize-none shadow-inner"
              ></textarea>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* MULTI-SELECT DES PRODUITS */}
          <div className="bg-white p-8 rounded-2xl border border-(--primary-color) shadow-lg space-y-6">
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Package size={16} className="text-[#2A8A42]" /> Composer le pack
            </h3>
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Sélectionnez les services</label>
              <Select
                  isMulti
                  isLoading={loadingProducts}
                  options={options}
                  placeholder="Choisir des produits..."
                  onChange={handleSelectChange}                    
                  classNamePrefix="bange-select" 
                  className="text-sm font-bold"
                  noOptionsMessage={() => "Aucun produit trouvé"}
              />
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-(--primary-color) shadow-lg space-y-6">
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2"><Tag size={16} /> Visibilité</h3>
            <select 
                name="status" value={formData.status} onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none cursor-pointer"
            >
                <option value="actif">Actif (Public)</option>
                <option value="inactif">Inactif (Brouillon)</option>
            </select>
          </div>

          <button 
            type="submit" disabled={isSubmitting} 
            className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            {isSubmitting ? "Publication..." : "Enregistrer le package"} <Send size={18} />
          </button>
        </aside>
      </form>
    </div>
  );
}
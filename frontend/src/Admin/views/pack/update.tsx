import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Tag, Users, Package, RefreshCcw } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { packService } from '../../../api/pack';
import { produitService } from '../../../api/produit';
import { type Produit } from '../../../data/users/produit/packagesData';
import Select, { type MultiValue } from 'react-select';
import Loader from '../../../views/components/partials/Loader';

interface ProductOption {
  value: number;
  label: string;
  type: string;
}

export default function UpdatePack() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Options pour le menu déroulant (Tous les produits)
  const [allOptions, setAllOptions] = useState<ProductOption[]>([]);
  
  // Valeurs actuellement sélectionnées dans le Select (pour l'affichage)
  const [selectedOptions, setSelectedOptions] = useState<ProductOption[]>([]);

  const [formData, setFormData] = useState({
    nom: '',
    type_client: 'PARTICULIER',
    profil: '',
    description: '',
    conditions: '',
    status: 'actif',
    produit_ids: [] as number[]
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // 1. Charger tous les produits disponibles
        const prodData = await produitService.getAll();
        const availableProducts: Produit[] = prodData.produits || prodData;
        const formattedOptions = availableProducts.map(p => ({
          value: p.id,
          label: p.nom,
          type: p.type
        }));
        setAllOptions(formattedOptions);

        // 2. Charger les données du pack à modifier
        if (id) {
          const packData = await packService.getOne(Number(id));
          const pack = packData.pack || packData;

          // Pré-remplir le formulaire
          setFormData({
            nom: pack.nom || '',
            type_client: pack.type_client || 'PARTICULIER',
            profil: pack.profil || '',
            description: pack.description || '',
            conditions: pack.conditions || '',
            status: pack.status || 'actif',
            produit_ids: pack.produits ? pack.produits.map((p: Produit) => p.id) : []
          });

          if (pack.produits) {
            const preselected = pack.produits.map((p: Produit) => ({
              value: p.id,
              label: p.nom,
              type: p.type
            }));
            setSelectedOptions(preselected);
          }
        }
      } catch (err) {
        console.error("Erreur chargement:", err);
        alert("Impossible de charger les données du pack.");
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

  const handleSelectChange = (newValue: MultiValue<ProductOption>) => {
    setSelectedOptions(newValue as ProductOption[]);
    const ids = newValue ? newValue.map(option => option.value) : [];
    setFormData(prev => ({ ...prev, produit_ids: ids }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.produit_ids.length === 0) {
      alert("Veuillez sélectionner au moins un produit.");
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
      await packService.update(Number(id), data);
      alert("Package mis à jour avec succès !");
      navigate("/admin/packs");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la mise à jour.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return (
    <Loader/>
  );

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader 
        titre="Modifier le"
        soustitre="Package"
        lien={[{ label: "Packages", path: "/admin/packs" }]}
        currentPage={`Édition #${id}`}
      />

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer">
        <ArrowLeft size={20} /> Retour
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        {/* COLONNE GAUCHE */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl border border-(--primary-color) shadow-lg space-y-8">
            
            <div className="space-y-2">
              <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2">Nom du package *</label>
              <input 
                type="text" name="nom" required value={formData.nom} onChange={handleChange}
                className="w-full px-6 py-4 bg-gray-50 border border-green-100 rounded-xl outline-none text-sm font-bold text-gray-800 focus:bg-white transition-all"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[13px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2"><Users size={14}/> Profil Cible *</label>
                    <input 
                        type="text" name="profil" required value={formData.profil} onChange={handleChange}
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
                name="description" rows={6} value={formData.description} onChange={handleChange}
                className="w-full px-8 py-6 bg-gray-50 border border-green-100 rounded-xl outline-none text-gray-600 font-medium resize-none shadow-inner focus:bg-white transition-all"
              ></textarea>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE */}
        <aside className="lg:col-span-4 space-y-6">
          
          <div className="bg-white p-8 rounded-2xl border border-(--primary-color) shadow-lg space-y-6">
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Package size={16} className="text-[#2A8A42]" /> Composer le pack
            </h3>
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Modifier les services</label>
              <Select
                  isMulti
                  options={allOptions}
                  value={selectedOptions} // Valeurs pré-remplies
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
            {isSubmitting ? <RefreshCcw className="animate-spin" size={18} /> : <Send size={18} />}
            Mettre à jour le package
          </button>
        </aside>
      </form>
    </div>
  );
}
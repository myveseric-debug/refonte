import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Mail,  Globe, RefreshCcw, Send } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import Select, { type SingleValue } from 'react-select';
import { agenceService } from '../../../api/agence';
import Loader from '../../../views/components/partials/Loader';


interface SelectOption {
  value: string;
  label: string;
}

export default function UpdateAgence() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- OPTIONS DES SELECTS ---
  const TypeOptions: SelectOption[] = [
    { value: 'agence', label: "Agence" },
    { value: 'gab', label: "Gab's" },
    { value: 'cash-deposit', label: "Cash Deposit" },
  ];
  const VilleOptions: SelectOption[] = [
    { value: 'douala', label: "Douala" },
    { value: 'yaounde', label: "Yaoundé" },
    { value: 'kribi', label: "Kribi" },
  ];
  const RegionOptions: SelectOption[] = [
    { value: 'littoral', label: "Littoral" },
    { value: 'centre', label: "Centre" },
    { value: 'nord', label: "Nord" },
    { value: 'ouest', label: "Ouest" },
    { value: 'sud', label: "Sud" },
  ];

  const [formData, setFormData] = useState({
    nom: '',
    adresse: '',
    email: '',
    telephone: '',
    ville: '',
    region: '',
    type: '',
    lat: '',
    lng: '', // Utilisation de lng pour la cohérence Back/Front
    status: 'actif'
  });

  // 1. CHARGEMENT DES DONNÉES EXISTANTES
  useEffect(() => {
    if (id) {
      agenceService.getOne(Number(id))
        .then(data => {
          // Ajustement selon si ton API renvoie { agence: {...} } ou directement l'objet
          const a = data.agence || data;
          setFormData({
            nom: a.nom || '',
            adresse: a.adresse || '',
            email: a.email || '',
            telephone: a.telephone || '',
            ville: a.ville || '',
            region: a.region || '',
            type: a.type || 'agence',
            lat: String(a.lat) || '',
            lng: String(a.lng) || '',
            status: a.status || 'actif'
          });
          setLoading(false);
        })
        .catch(err => {
          console.error("Erreur chargement agence:", err);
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
    data.append('nom', formData.nom);
    data.append('adresse', formData.adresse);
    data.append('email', formData.email);
    data.append('telephone', formData.telephone);
    data.append('ville', formData.ville);
    data.append('region', formData.region);
    data.append('type', formData.type);
    data.append('lat', formData.lat);
    data.append('lng', formData.lng);
    data.append('status', formData.status);
    
    // TRÈS IMPORTANT : On simule le PUT pour Laravel
    data.append('_method', 'PUT');

    try {
      await agenceService.update(Number(id), data);
      alert("Agence mise à jour avec succès !");
      navigate("/admin/agences");
    } catch (error) {
      console.error("Erreur API :", error);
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
        soustitre="Point de Service"
        lien={[{ label: "Agences", path: "/admin/agences" }]}
        currentPage={`Édition : ${formData.nom}`}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] transition-colors font-bold text-[13px] uppercase tracking-widest cursor-pointer group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
        Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        {/* COLONNE GAUCHE : INFOS GÉNÉRALES */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl border border-(--primary-color) shadow-lg space-y-8">
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Nom du point de service *</label>
              <input type="text" name="nom" required value={formData.nom} onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-lg font-bold text-gray-800" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                        <Mail size={12}/> Email de contact
                    </label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 transition-all outline-none text-sm font-bold text-gray-800" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                        <Phone size={12}/> Téléphone
                    </label>
                    <input type="text" name="telephone" required value={formData.telephone} onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 transition-all outline-none text-sm font-bold text-gray-800" />
                </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                <MapPin size={12}/> Localisation Physique *
              </label>
              <textarea name="adresse" rows={4} required value={formData.adresse} onChange={handleChange} className="w-full px-8 py-6 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-medium text-gray-600 resize-none shadow-inner" />
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : CONFIGURATION */}
        <aside className="lg:col-span-4 space-y-6">
          
          <div className="bg-white p-8 rounded-2xl border border-(--primary-color) shadow-lg space-y-6">
            <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Globe size={18} className="text-[#862333]" /> Géolocalisation
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Type *</label>
                <Select
                    options={TypeOptions}
                    classNamePrefix="react-select"
                    value={TypeOptions.find(opt => opt.value === formData.type)}
                    onChange={(opt: SingleValue<SelectOption>) => setFormData(prev => ({ ...prev, type: opt?.value || '' }))}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Région *</label>
                <Select
                    options={RegionOptions}
                    classNamePrefix="react-select"
                    value={RegionOptions.find(opt => opt.value === formData.region)}
                    onChange={(opt: SingleValue<SelectOption>) => setFormData(prev => ({ ...prev, region: opt?.value || '' }))}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Ville *</label>
                <Select
                    options={VilleOptions}
                    classNamePrefix="react-select"
                    value={VilleOptions.find(opt => opt.value === formData.ville)}
                    onChange={(opt: SingleValue<SelectOption>) => setFormData(prev => ({ ...prev, ville: opt?.value || '' }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Latitude</label>
                    <input type="text" name="lat" value={formData.lat} onChange={handleChange} className="w-full px-4 py-2.5 bg-gray-50 border-none rounded-xl font-bold text-xs outline-none shadow-inner" />
                </div>
                <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Longitude</label>
                    <input type="text" name="lng" value={formData.lng} onChange={handleChange} className="w-full px-4 py-2.5 bg-gray-50 border-none rounded-xl font-bold text-xs outline-none shadow-inner" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest">Statut du point</h3>
            <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs uppercase outline-none focus:ring-2 focus:ring-[#2A8A42]/10">
                <option value="actif">Actif</option>
                <option value="inactif">Inactif</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl hover:bg-[#237035] transition-all flex items-center justify-center gap-3 disabled:bg-gray-300"
          >
            {isSubmitting ? <RefreshCcw className="animate-spin" size={18} /> : <Send size={18} />}
            {isSubmitting ? "Mise à jour..." : "Enregistrer les modifications"}
          </button>
        </aside>

      </form>
    </div>
  );
}
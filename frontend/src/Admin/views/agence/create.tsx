import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Mail, Navigation, Globe, RefreshCcw } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import Select, { type SingleValue } from 'react-select';
import { agenceService } from '../../../api/agence';

interface SelectOption {
  value: string;
  label: string;
}

export default function AddAgence() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Options pour le Select
  const CategorieOptions: SelectOption[] = [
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

  // État du formulaire
  const [formData, setFormData] = useState({
    nom: '',
    adresse: '',
    email: '',
    telephone: '',
    ville: 'douala',
    region: 'littoral',
    type: 'agence',
    lat: '',
    lng: '', 
    status: 'actif'
  });

  // Gestion des inputs classiques
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

    try {
      await agenceService.create(data);
      alert("Agence ajoutée avec succès au réseau !");
      navigate("/admin/agences");
    } catch (error) {
      console.error("Erreur lors de la création :", error);
      alert("Une erreur est survenue lors de l'enregistrement.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 font-sans pb-20">
      
      <AdminPageHeader 
        titre="Ajouter une"
        soustitre="Agence / GAB"
        lien={[{ label: "Agences", path: "/admin/agences" }]}
        currentPage="Nouveau Point"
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
          <div className="bg-white p-8 md:p-12 rounded-2xl border border-(--primary-color) shadow-lg shadow-green-200/20 space-y-8">
            
            {/* Nom */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">
                Nom du point (Agence ou GAB) *
              </label>
              <input 
                type="text"
                name="nom"
                required
                value={formData.nom}
                placeholder="Ex: Agence Akwa - Boulevard de la Liberté"
                className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-lg font-bold text-gray-800"
                onChange={handleChange}
              />
            </div>

            {/* Email & Tel */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                        <Mail size={12}/> Adresse Email *
                    </label>
                    <input 
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        placeholder="agence.akwa@banque.cm"
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm font-bold text-gray-800"
                        onChange={handleChange}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                        <Phone size={12}/> Contact Téléphonique *
                    </label>
                    <input 
                        type="text"
                        name="telephone"
                        required
                        value={formData.telephone}
                        placeholder="+237 6xx xxx xxx"
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none text-sm font-bold text-gray-800"
                        onChange={handleChange}
                    />
                </div>
            </div>

            {/* Adresse */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                <MapPin size={12}/> Localisation Physique *
              </label>
              <textarea 
                name="adresse"
                rows={4}
                required
                value={formData.adresse}
                placeholder="Ex: Face direction générale, Immeuble Bange..."
                className="w-full px-8 py-6 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white transition-all outline-none font-medium text-gray-600 leading-relaxed resize-none shadow-inner"
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : PARAMÈTRES */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Bloc Configuration Géographique */}
          <div className="bg-white p-8 rounded-2xl border border-(--primary-color) shadow-lg shadow-green-200/20 space-y-6">
            <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Globe size={18} className="text-[#862333]" /> Configuration Réseau
            </h3>

            <div className="space-y-4">
              {/* Type */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Type d'établissement *</label>
                <Select
                    options={CategorieOptions}
                    classNamePrefix="react-select"
                    defaultValue={CategorieOptions[0]}
                    onChange={(opt: SingleValue<SelectOption>) => setFormData(prev => ({ ...prev, type: opt?.value || 'agence' }))}
                    isSearchable={false}
                />
              </div>

              {/* Région */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Région Administrative *</label>
                <Select
                    options={RegionOptions}
                    classNamePrefix="react-select"
                    defaultValue={RegionOptions[0]}
                    onChange={(opt: SingleValue<SelectOption>) => setFormData(prev => ({ ...prev, region: opt?.value || '' }))}
                />
              </div>

              {/* Ville */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Ville de rattachement *</label>
                <Select
                    options={VilleOptions}
                    classNamePrefix="react-select"
                    defaultValue={VilleOptions[0]}
                    onChange={(opt: SingleValue<SelectOption>) => setFormData(prev => ({ ...prev, ville: opt?.value || '' }))}
                />
              </div>

              {/* Coordonnées GPS */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Latitude</label>
                    <input 
                        type="text" name="lat" placeholder="4.0511"
                        required
                        className="w-full px-4 py-2.5 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none focus:bg-white transition-colors shadow-inner"
                        onChange={handleChange}
                    />
                </div>
                <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Longitude</label>
                    <input 
                        type="text" name="lng" placeholder="9.7679"
                        required
                        className="w-full px-4 py-2.5 bg-gray-50 border-none rounded-xl font-bold text-xs text-gray-700 outline-none focus:bg-white transition-colors shadow-inner"
                        onChange={handleChange}
                    />
                </div>
              </div>
            </div>
          </div>

          {/* Statut (Caché mais géré dans le state) */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-400 uppercase">Statut par défaut</span>
                <span className="text-[10px] font-black text-[#2A8A42] uppercase bg-green-50 px-2 py-1 rounded">ACTIF</span>
             </div>
          </div>

          {/* BOUTON DE VALIDATION */}
          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-3 disabled:bg-gray-300"
          >
            {isSubmitting ? (
                <>
                    <RefreshCcw className="animate-spin" size={18} />
                    Enregistrement...
                </>
            ) : (
                <>
                    <Navigation size={18} />
                    Publier l'agence
                </>
            )}
          </button>
        </aside>

      </form>
    </div>
  );
}
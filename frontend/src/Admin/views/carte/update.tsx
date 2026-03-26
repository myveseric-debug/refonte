import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, Tag, Send, Plus, Trash2, List, LayoutGrid, RefreshCcw } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { carteService } from '../../../api/carte';
import Loader from '../../../views/components/partials/Loader';

export default function UpdateCarte() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const [privileges, setPrivileges] = useState<{ libelle: string }[]>([]);
  const [details, setDetails] = useState<{ libelle: string; valeur: string }[]>([]);

  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    type_carte: 'VISA',
    status: 'actif',
  });

  const BaseURL = "http://localhost:8000";

  // 1. CHARGEMENT DES DONNÉES EXISTANTES
  useEffect(() => {
    if (id) {
      carteService.getOne(Number(id))
        .then(data => {
          // On adapte selon si ton API renvoie { carte: {...} } ou directement l'objet
          const c = data.carte || data;
          
          setFormData({
            nom: c.nom || '',
            description: c.description || '',
            type_carte: c.type_carte || 'VISA',
            status: c.status || 'actif',
          });

          // Récupération des listes dynamiques (JSON décodé par le back)
          if (c.liste_details) setDetails(c.liste_details);
          if (c.privileges) setPrivileges(c.privileges);
          
          // Image actuelle
          if (c.image) {
            setPreviewImage(c.image.startsWith('http') ? c.image : `${BaseURL}${c.image}`);
          }
          
          setLoading(false);
        })
        .catch(err => {
          console.error("Erreur chargement carte:", err);
          setLoading(false);
        });
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  // --- LOGIQUE DYNAMIQUE (Détails & Privilèges) ---
  const addDetail = () => setDetails([...details, { libelle: '', valeur: '' }]);
  const removeDetail = (index: number) => setDetails(details.filter((_, i) => i !== index));
  const handleDetailChange = (index: number, field: 'libelle' | 'valeur', value: string) => {
    const newDetails = [...details];
    newDetails[index][field] = value;
    setDetails(newDetails);
  };

  const addPrivilege = () => setPrivileges([...privileges, { libelle: '' }]);
  const removePrivilege = (index: number) => setPrivileges(privileges.filter((_, i) => i !== index));
  const handlePrivilegeChange = (index: number, value: string) => {
    const newPrivileges = [...privileges];
    newPrivileges[index].libelle = value;
    setPrivileges(newPrivileges);
  };

  // 2. SOUMISSION DU FORMULAIRE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const data = new FormData();
    data.append('nom', formData.nom);
    data.append('type_carte', formData.type_carte);
    data.append('description', formData.description);
    data.append('status', formData.status);
    data.append('liste_details', JSON.stringify(details));
    data.append('privileges', JSON.stringify(privileges));
    
    // Astuce Laravel pour le PUT avec multipart/form-data
    data.append('_method', 'PUT');

    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      // Note: On utilise souvent une méthode POST avec _method PUT pour les fichiers dans Laravel
      await carteService.update(Number(id), data);
      alert("Carte mise à jour avec succès !");
      navigate("/admin/cartes");
    } catch (error) {
      console.error("Erreur API :", error);
      alert("Une erreur est survenue lors de la mise à jour.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader
        titre="Modifier la"
        soustitre="Carte Bancaire"
        lien={[{ label: "Cartes", path: "/admin/cartes" }]}
        currentPage={`Édition : ${formData.nom}`}
      />

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] font-bold text-[11px] uppercase tracking-widest cursor-pointer group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-green-200 border-(--primary-color) border shadow-lg space-y-8">
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <Tag size={12} /> Nom de la carte *
                </label>
                <input type="text" name="nom" value={formData.nom} required onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 transition-all outline-none text-sm font-bold text-gray-800" />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <LayoutGrid size={12} /> Type de carte *
                </label>
                <select name="type_carte" value={formData.type_carte} required onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 outline-none text-sm font-bold text-gray-700 cursor-pointer">
                  <option value="VISA">Visa</option>
                  <option value="GIMAC">Gimac</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Description</label>
              <textarea name="description" rows={3} value={formData.description} onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 outline-none text-sm font-medium text-gray-600 resize-none shadow-inner" />
            </div>

            {/* PLAFONDS */}
            <div className="pt-8 border-t border-gray-100 space-y-5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <List size={14} className="text-[#2A8A42]" /> Plafonds autorisés
                </label>
                <button type="button" onClick={addDetail} className="text-[9px] bg-[#2A8A42] text-white px-4 py-2 rounded-full font-bold uppercase tracking-widest hover:bg-[#1e632f] transition-all flex items-center gap-1 shadow-lg">
                  <Plus size={14} /> Ajouter un champ
                </button>
              </div>
              <div className="space-y-3">
                {details.map((detail, index) => (
                  <div key={index} className="flex gap-3">
                    <input type="text" placeholder="Libellé" value={detail.libelle} onChange={(e) => handleDetailChange(index, 'libelle', e.target.value)} className="flex-1 px-4 py-3 bg-gray-50 rounded-xl text-xs font-bold outline-none border border-transparent focus:border-[#2A8A42]/20 shadow-inner" />
                    <input type="text" placeholder="Valeur" value={detail.valeur} onChange={(e) => handleDetailChange(index, 'valeur', e.target.value)} className="flex-1 px-4 py-3 bg-gray-50 rounded-xl text-xs font-bold outline-none border border-transparent focus:border-[#2A8A42]/20 shadow-inner" />
                    <button type="button" onClick={() => removeDetail(index)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                  </div>
                ))}
              </div>
            </div>

            {/* PRIVILÈGES */}
            <div className="pt-8 border-t border-gray-100 space-y-5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <Plus size={14} className="text-[#2A8A42]" /> Privilèges de la carte
                </label>
                <button type="button" onClick={addPrivilege} className="text-[9px] bg-[#2A8A42] text-white px-4 py-2 rounded-full font-bold uppercase tracking-widest hover:bg-[#1e632f] transition-all flex items-center gap-1 shadow-lg">
                  <Plus size={14} /> Ajouter un privilège
                </button>
              </div>
              <div className="space-y-3">
                {privileges.map((privilege, index) => (
                  <div key={index} className="flex gap-3">
                    <input type="text" placeholder="Description du privilège" value={privilege.libelle} onChange={(e) => handlePrivilegeChange(index, e.target.value)} className="flex-1 px-4 py-3 bg-gray-50 rounded-xl text-xs font-bold outline-none border border-transparent focus:border-[#2A8A42]/20 shadow-inner" />
                    <button type="button" onClick={() => removePrivilege(index)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- COLONNE DROITE --- */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-2xl border shadow-lg border-[#2A8A42]/10 space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2 ">
              <ImageIcon size={18} className="text-[#2A8A42]" /> Image de la carte
            </h3>
            <div className="relative group cursor-pointer">
              <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer" />
              <div className={`aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-[#2A8A42]/30 ${previewImage ? 'p-0' : 'p-6 bg-gray-50'}`}>
                {previewImage ? (
                  <img src={previewImage} className="w-full h-full object-contain p-4 bg-white" alt="Preview" />
                ) : (
                  <Plus size={24} className="text-gray-300" />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <p className="text-white text-[10px] font-bold uppercase">Changer l'image</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#2A8A42]/10 shadow-lg space-y-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Tag size={18} className="text-[#862333]" /> Visibilité
            </h3>
            <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl font-bold text-xs uppercase outline-none focus:ring-2 focus:ring-[#2A8A42]/10">
                <option value="actif">Actif</option>
                <option value="inactif">Inactif</option>
            </select>
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-xl hover:bg-[#237035] transition-all flex items-center justify-center gap-3 disabled:bg-gray-400">
            {isSubmitting ? <RefreshCcw className="animate-spin" size={18} /> : <Send size={18} />}
            {isSubmitting ? "Mise à jour..." : "Enregistrer les modifications"}
          </button>
        </aside>
      </form>
    </div>
  );
}
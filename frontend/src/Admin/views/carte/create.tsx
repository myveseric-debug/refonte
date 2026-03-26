import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, Tag, Send, Plus, Trash2, List, LayoutGrid } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import { carteService } from '../../../api/carte';

export default function AddCarte() {
  const navigate = useNavigate();
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [privileges, setPrivileges] = useState<{ libelle: string }[]>([]);
  const [details, setDetails] = useState<{ libelle: string; valeur: string }[]>([]);

  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    type_carte: 'VISA',
    status: 'actif',
  });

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

  // Gestion des détails dynamiques
  const addDetail = () => setDetails([...details, { libelle: '', valeur: '' }]);
  const removeDetail = (index: number) => setDetails(details.filter((_, i) => i !== index));

  const addPrivilege = () => setPrivileges([...privileges, { libelle: '' }]);
  const removePrivilege = (index: number) => setPrivileges(privileges.filter((_, i) => i !== index));

  const handleDetailChange = (index: number, field: 'libelle' | 'valeur', value: string) => {
    const newDetails = [...details];
    newDetails[index][field] = value;
    setDetails(newDetails);
  };

  const handlePrivilegeChange = (index: number, field: 'libelle', value: string) => {
    const newPrivileges = [...privileges];
    newPrivileges[index][field] = value;
    setPrivileges(newPrivileges);
  };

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

    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      await carteService.create(data);
      alert("carte créé avec succès !");
      navigate("/admin/cartes");
    } catch (error) {
      console.error("Erreur API :", error);
      alert("Une erreur est survenue lors de l'envoi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader
        titre="Nouvelle "
        soustitre="Carte"
        lien={[{ label: "Cartes", path: "/admin/cartes" }]}
        currentPage="Création"
      />

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-[#2A8A42] font-bold text-[11px] uppercase tracking-widest cursor-pointer group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Retour à la liste
      </button>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">

        {/* --- COLONNE GAUCHE (CONTENU PRINCIPAL) --- */}
        <div className="lg:col-span-8 space-y-6 ">
          <div className="bg-white p-8 md:p-12 rounded-2xl  shadow-green-200  border-(--primary-color) border shadow-lg borderspace-y-8">

            <div className="grid md:grid-cols-2 gap-8">
              {/* Nom du cartes */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <Tag size={12} /> Nom de la carte*
                </label>
                <input type="text" name="nom"
                  value={formData.nom} required onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 transition-all outline-none text-sm font-bold text-gray-800"
                  placeholder="Ex: Visa Classique...."
                />
              </div>

              {/* Catégorie  */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <LayoutGrid size={12} /> Type de carte *
                </label>
                <select
                  name="type_carte"
                  value={formData.type_carte}
                  required
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 outline-none text-sm font-bold text-gray-700 cursor-pointer"
                >
                  <option value="VISA">Visa</option>
                  <option value="GIMAC">Gimac</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Description</label>
              <textarea name="description" rows={2} value={formData.description} onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-4 focus:ring-[#2A8A42]/5 outline-none text-sm font-medium text-gray-600 resize-none" placeholder="Bref description de la carte..."></textarea>
            </div>



            {/* Liste des détails dynamiques */}
            <div className="pt-8 border-t border-gray-100 space-y-5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <List size={14} className="text-[#2A8A42]" /> Plafonds autorisés
                </label>
                <button type="button" onClick={addDetail} className="text-[9px] bg-[#2A8A42] text-white px-4 py-2 rounded-full font-bold uppercase tracking-widest hover:bg-[#1e632f] transition-all flex items-center gap-1 shadow-lg shadow-green-900/20">
                  <Plus size={14} /> Ajouter un champ
                </button>
              </div>

              <div className="space-y-3">
                {details.map((detail, index) => (
                  <div key={index} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
                    <input type="text" placeholder="Libellé (ex: retrait journalier)" value={detail.libelle} onChange={(e) => handleDetailChange(index, 'libelle', e.target.value)} className="flex-1 px-4 py-3 bg-gray-50 rounded-xl text-xs font-bold outline-none border border-transparent focus:border-[#2A8A42]/20 shadow-inner" />
                    <input type="text" placeholder="Valeur" value={detail.valeur} onChange={(e) => handleDetailChange(index, 'valeur', e.target.value)} className="flex-1 px-4 py-3 bg-gray-50 rounded-xl text-xs font-bold outline-none border border-transparent focus:border-[#2A8A42]/20 shadow-inner" />
                    <button type="button" onClick={() => removeDetail(index)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                  </div>
                ))}
                {details.length === 0 && (
                  <p className="text-[10px] text-gray-400 italic text-center py-4 border-2 border-dashed border-gray-50 rounded-2xl">Aucun détail technique ajouté pour le moment.</p>
                )}
              </div>
            </div>
            <div className="pt-8 border-t border-gray-100 space-y-5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <List size={14} className="text-[#2A8A42]" /> Liste des Privilèges de la carte
                </label>
                <button type="button" onClick={addPrivilege} className="text-[9px] bg-[#2A8A42] text-white px-4 py-2 rounded-full font-bold uppercase tracking-widest hover:bg-[#1e632f] transition-all flex items-center gap-1 shadow-lg shadow-green-900/20">
                  <Plus size={14} /> Ajouter un champ
                </button>
              </div>

              <div className="space-y-3">
                {privileges.map((privilege, index) => (
                  <div key={index} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
                    <input type="text" placeholder="Libellé (ex: Assurance voyage multirisque incluse)" value={privilege.libelle} onChange={(e) => handlePrivilegeChange(index, 'libelle', e.target.value)} className="flex-1 px-4 py-3 bg-gray-50 rounded-xl text-xs font-bold outline-none border border-transparent focus:border-[#2A8A42]/20 shadow-inner" />
                    <button type="button" onClick={() => removePrivilege(index)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                  </div>
                ))}
                {details.length === 0 && (
                  <p className="text-[10px] text-gray-400 italic text-center py-4 border-2 border-dashed border-gray-50 rounded-2xl">Aucun privilège ajouté pour le moment.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* --- COLONNE DROITE --- */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Bloc Logo */}
          <div className="bg-white p-8 rounded-2xl border shadow-lg border-[#2A8A42]/10 space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2 ">
              <ImageIcon size={18} className="text-[#2A8A42]" /> Image de la carte
            </h3>
            <div className="relative group cursor-pointer">
              <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer" />
              <div className={`aspect-video rounded-2xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-[#2A8A42]/30 ${previewImage ? 'p-0' : 'p-6 bg-gray-50'}`}>
                {previewImage ? <img src={previewImage} className="w-full h-full object-contain p-4 bg-white" alt="Preview" /> : <><Plus size={24} className="text-gray-300 mb-2" /><p className="text-[10px] font-bold text-gray-400 uppercase">Choisir une photo</p></>}
              </div>
            </div>
          </div>

          {/* Bloc Paramètres */}
          <div className="p-8 rounded-2xl space-y-6">

            <div className="space-y-5">

              <div className="space-y-1.5 hidden">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Statut</label>
                <input type="text" name="status" value={formData.status} onChange={handleChange} placeholder="ex: Landmark, Globe..." className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold text-xs outline-none" />
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-[#2A8A42] text-white rounded-3xl font-bold text-xs uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer disabled:bg-gray-300">
                {isSubmitting ? "Envoi..." : "Enregistrer"} <Send size={16} />
              </button>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
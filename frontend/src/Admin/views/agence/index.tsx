import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Mail, Phone, } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import AdminSearch from '../../components/AdminSearch';
import DataTable from '../../components/table';
import ActionMenu from '../../components/actionmenu';
import { type Agence } from '../../../data/users/about/agenciesData';
import { agenceService } from '../../../api/agence';
import Loader from '../../../views/components/partials/Loader';

export default function AdminAgence() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [agences, setAgences] = useState<Agence[]>([]); 
  const [loading, setLoading] = useState(true);

  // 1. CHARGEMENT DES DONNÉES
  useEffect(() => {
    agenceService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.agences || []);
        setAgences(rawData);
        setTimeout(() => setLoading(false), 1);
      })
      .catch(err => {
        console.error("Erreur chargement agences:", err);
        setLoading(false);
      });
  }, []);

  // 2. GESTION DE LA SUPPRESSION
  const handleDelete = async (id: number, nom: string) => {
    if (window.confirm(`Voulez-vous vraiment supprimer l'agence "${nom}" ?`)) {
      try {
        await agenceService.delete(id);
        setAgences(prev => prev.filter(a => a.id !== id));
      } catch (error) {
        console.error("Erreur suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  // 3. LOGIQUE DE FILTRAGE
  const filteredAgences = agences.filter(a => 
    a.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.ville?.toLowerCase().includes(searchTerm.toLowerCase())
  );

 const columns = [
  { header: "Nom", width: "w-[5%]", align: "left" as const },
  { header: "Catégorie", width: "w-[15%]", align: "center" as const },
  { header: "Localisation", width: "w-[20%]", align: "left" as const },
  { header: "Contacts", width: "w-[20%]", align: "left" as const },
  { header: "Statut", width: "w-[15%]", align: "center" as const },
  { header: "Action", width: "w-[10%]", align: "right" as const } 
];

  const getTypeStyle = (type: string) => {
    switch (type?.toLowerCase()) {
      case 'agence': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'gab': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'cash-deposit': return 'bg-amber-50 text-amber-700 border-amber-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader
        titre="Réseau des"
        soustitre="Agences & GAB"
        lien={[{ label: "Dashboard", path: "/admin" }]}
        currentPage="Agences"
        buttonLabel="Ajouter un point"
        buttonPath="/admin/agence/ajouter"
      />

      <AdminSearch
        placeholder="Rechercher par nom ou ville..."
        value={searchTerm}
        onChange={setSearchTerm}
      />

      <DataTable<Agence>
        columns={columns}
        data={filteredAgences}
        renderRow={(agence) => (
          <>
            {/* Colonne Nom */}
            <td className="p-6">
              <p className="text-[13px] font-black text-gray-900 uppercase tracking-tight" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {agence.nom}
              </p>
            </td>

            {/* Colonne Catégorie */}
            <td className="p-6 text-center">
              <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border ${getTypeStyle(agence.type)}`}>
                {agence.type}
              </span>
            </td>

            {/* Colonne Localisation */}
            <td className="p-6">
              <div className="space-y-1">
                <p className="text-[11px] font-bold text-gray-700 uppercase flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#2A8A42]" /> {agence.ville}
                </p>
                <p className="text-[10px] text-gray-400 font-medium italic line-clamp-1">
                  {agence.region}
                </p>
              </div>
            </td>

            {/* Colonne Contacts */}
            <td className="p-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-gray-600">
                  <Mail size={12} className="text-gray-400" /> {agence.email}
                </div>
                <div className="flex items-center gap-2 text-[11px] font-bold text-gray-800">
                  <Phone size={12} className="text-[#2A8A42]" /> {agence.telephone}
                </div>
              </div>
            </td>

            {/* Colonne Statut (Maintenant accessible directement) */}
            <td className="p-6 text-center">
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${
                agence.status?.toLowerCase() === 'inactif' 
                ? 'bg-rose-50 text-rose-700 border-rose-100' 
                : 'bg-green-50 text-green-700 border-green-100'
              }`}>
                {agence.status || 'actif'}
              </span>
            </td>
            
            {/* Colonne Actions */}
            <td className="p-6 text-right">
              <ActionMenu
                onView={() => navigate(`/admin/agence/detail/${agence.id}`)}
                onEdit={() => navigate(`/admin/agence/modifier/${agence.id}`)}
                onDelete={() => handleDelete(agence.id, agence.nom)}
              />
            </td>
          </>
        )}
      />
    </div>
  )
}
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building, MapPin, Calendar} from 'lucide-react';
import DataTable from '../../components/table';
import ActionMenu from '../../components/actionmenu';
import AdminSearch from '../../components/AdminSearch';
import AdminPageHeader from '../../components/PageHeader';
import { type JobOffer } from '../../../data/users/about/careersData';
import { carriereService } from '../../../api/carriere';
import Loader from '../../../views/components/partials/Loader';

export default function AdminCarriere() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [jobs, setJobs] = useState<JobOffer[]>([]); 
  const [loading, setLoading] = useState(true);

  // 1. CHARGEMENT DES DONNÉES
  useEffect(() => {
    carriereService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.carrieres || []);
        setJobs(rawData);
        setTimeout(() => setLoading(false), 1);
      })
      .catch(err => {
        console.error("Erreur de récupération des offres:", err);
        setLoading(false);
      });
  }, []);

  // 2. GESTION DE LA SUPPRESSION
  const handleDelete = async (id: number, titre: string) => {
    if (window.confirm(`Voulez-vous vraiment supprimer l'offre : "${titre}" ?`)) {
      try {
        await carriereService.delete(id);
        setJobs(prev => prev.filter(job => job.id !== id));
        alert("Offre supprimée avec succès.");
      } catch (error) {
        console.error("Erreur suppression:", error);
        alert("Impossible de supprimer cette offre.");
      }
    }
  };

  // 3. FILTRAGE RECHERCHE
  const filtered = jobs.filter(job => 
    job.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.departement?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: "Poste & Département", width: "w-[30%]", align: "left" as const },
    { header: "Localisation", width: "w-[15%]", align: "left" as const },
    { header: "Type", width: "w-[12%]", align: "center" as const },
    { header: "Date Limite", width: "w-[13%]", align: "left" as const },
    { header: "Statut", width: "w-[10%]", align: "center" as const },
    { header: "Actions", width: "w-[15%]", align: "right" as const }
  ];

  // Helper pour les couleurs de badge type de contrat
  const getTypeColor = (type: string) => {
    switch (type.toUpperCase()) {
      case 'CDI': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'CDD': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'STAGE': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-10 font-sans pb-20">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Gestion des"
        soustitre="Offres d'Emploi"
        lien={[{ label: "Tableau de bord", path: "/admin" }]}
        currentPage="Carrières"
        buttonLabel="Nouvelle Offre"
        buttonPath="/admin/carriere/ajouter"
      />

      {/* RECHERCHE */}
      <AdminSearch 
        placeholder="Rechercher par titre ou département..." 
        value={searchTerm} 
        onChange={setSearchTerm} 
      />

      {/* TABLEAU */}
      <DataTable<JobOffer>
        columns={columns}
        data={filtered}
        renderRow={(job) => (
          <>
            {/* Colonne Poste */}
            <td className="p-6 text-left">
              <div className="space-y-1">
                <p className="text-[13px] font-bold text-gray-900 uppercase tracking-tight" style={{ fontFamily: 'var(--font-bange-main)' }}>
                   {job.titre}
                </p>
                <p className="flex items-center gap-1.5 text-[10px] text-[#2A8A42] font-black uppercase tracking-widest">
                   <Building size={12} /> {job.departement}
                </p>
              </div>
            </td>
            
            {/* Colonne Adresse */}
            <td className="p-6 text-left">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-gray-600 uppercase italic">
                <MapPin size={12} className="text-gray-400" /> {job.adresse}
              </div>
            </td>

            {/* Colonne Type de Contrat */}
            <td className="p-6 text-center">
               <span className={`px-3 py-1 rounded-lg text-[11px] font-black uppercase border ${getTypeColor(job.type)}`}>
                 {job.type}
               </span>
            </td>

            {/* Colonne Date */}
            <td className="p-6 text-left">
              <div className="flex items-center gap-2 font-bold text-[12px] text-gray-700">
                <Calendar size={13} className="text-gray-400" />
                {new Date(job.date_limite).toLocaleDateString('fr-FR')}
              </div>
            </td>

            {/* Colonne Statut */}
            <td className="p-6 text-center">
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter border ${
                job.status.toLowerCase() === 'actif' 
                ? 'bg-green-50 text-green-700 border-green-100' 
                : 'bg-rose-50 text-rose-700 border-rose-100'
              }`}>
                {job.status}
              </span>
            </td>

            {/* Actions */}
            <td className="p-6 text-right">
              <ActionMenu 
                onView={() => navigate(`/admin/carriere/detail/${job.id}`)} 
                onEdit={() => navigate(`/admin/carriere/modifier/${job.id}`)} 
                onDelete={() => handleDelete(job.id, job.titre)} 
              />
            </td>
          </>
        )}
      />
    </div>
  );
}
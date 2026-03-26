import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminPageHeader from '../../components/PageHeader';
import AdminSearch from '../../components/AdminSearch';
import DataTable from '../../components/table';
import ActionMenu from '../../components/actionmenu';
import { type Member } from '../../../data/users/about/governanceData';
import { gouvernanceService } from '../../../api/gouvernance';
import Loader from '../../../views/components/partials/Loader';
import { Award} from 'lucide-react';

export default function AdminGouvernance() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [gouvernances, setGouvernances] = useState<Member[]>([]); 
  const [loading, setLoading] = useState(true);
  const PubURL = "http://localhost:8000";

  // CHARGEMENT DES DONNÉES 
  useEffect(() => {
    gouvernanceService.getAll()
      .then(data => {
        console.log("Données reçues du serveur :", data);
        const rawData = Array.isArray(data) ? data : (data.gouvernances || []);
        const sortedData = [...rawData].sort((a, b) => a.hierarchy - b.hierarchy);
        setGouvernances(sortedData);
        setTimeout(() => setLoading(false), 1);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // GESTION DE LA SUPPRESSION
  const handleDelete = async (id: number, nom: string) => {
    if (window.confirm(`Supprimer "${nom}" de la gouvernance ?`)) {
      try {
        await gouvernanceService.delete(id);
        setGouvernances(prev => prev.filter(m => m.id !== id));
      } catch (error) {
        console.error("Erreur suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  const getCategoryDetails = (cat: string) => {
    const category = cat?.toLowerCase();
    switch (category) {
      case 'conseil':
        return { label: "Conseil d'Administration", color: "bg-red-50 text-[#862333] border-red-100" };
      case 'direction':
        return { label: "Direction Générale", color: "bg-green-50 text-[#2A8A42] border-green-100" };
      case 'services':
        return { label: "Services", color: "bg-blue-50 text-blue-700 border-blue-100" };
      default:
        return { label: cat, color: "bg-gray-50 text-gray-600 border-gray-100" };
    }
  };

  const filtered = gouvernances.filter(a => 
    a.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: "Rang", width: "w-[8%]", align: "center" as const },
    { header: "Portrait", width: "w-[12%]", align: "left" as const },
    { header: "Nom & Prénom", width: "w-[25%]", align: "left" as const },
    { header: "Fonction / Rôle", width: "w-[25%]", align: "left" as const },
    { header: "Catégorie", width: "w-[15%]", align: "center" as const },
    { header: "Statut", width: "w-[10%]", align: "center" as const },
    { header: "Actions", width: "w-[5%]", align: "right" as const }
  ];

  if (loading) return <Loader/>

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader
        titre="Équipe de"
        soustitre="Gouvernance"
        lien={[{ label: "Dashboard", path: "/admin" }]}
        currentPage="Gouvernance"
        buttonLabel="Ajouter un dirigeant"
        buttonPath="/admin/gouvernance/ajouter"
      />

      <AdminSearch
        placeholder="Rechercher un membre par nom..."
        value={searchTerm}
        onChange={setSearchTerm}
      />

      <DataTable<Member>
        columns={columns}
        data={filtered}
        renderRow={(member) => {
          const catInfo = getCategoryDetails(member.categorie);
          return (
            <>
              <td className="p-6 text-center">
                <div className="flex flex-col items-center">
                    <Award size={14} className={member.hierarchy === 1 ? "text-amber-500" : "text-slate-300"} />
                    <span className="font-black text-gray-900 text-sm">
                    {member.hierarchy === 1 ? "N" : `N-${member.hierarchy - 1}`}
                    </span>
                </div>
              </td>
              
              <td className="p-6">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-md bg-slate-50 group">
                  <img 
                    src={member.image.startsWith('http') ? member.image : `${PubURL}${member.image}`} 
                    alt={member.nom} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=" + member.nom }}
                  />
                </div>
              </td>

              <td className="p-6">
                <p className="text-[13px] uppercase font-black text-gray-800" style={{ fontFamily: 'var(--font-bange-main)' }}>
                    {member.nom}
                </p>
              </td>

              <td className="p-6">
                <p className="text-[11px] font-bold italic leading-tight text-gray-500 line-clamp-2 max-w-50">
                  {member.role}
                </p>
              </td>

              <td className="p-6 text-center">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border ${catInfo.color}`}>
                  {catInfo.label}
                </div>
              </td>

              <td className="p-6 text-center">
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${
                  member.status.toLowerCase() === 'actif' 
                  ? 'bg-green-50 text-green-700 border-green-100' 
                  : 'bg-red-50 text-red-700 border-red-100'
                }`}>
                  {member.status}
                </span>
              </td>

              <td className="p-6 text-right">
                <ActionMenu
                  onView={() => navigate(`/admin/gouvernance/detail/${member.id}`)}
                  onEdit={() => navigate(`/admin/gouvernance/modifier/${member.id}`)}
                  onDelete={() => handleDelete(member.id, member.nom)}
                />
              </td>
            </>
          );
        }}
      />
    </div>
  );
}
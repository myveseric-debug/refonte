import { useState, useEffect } from 'react';
import DataTable from '../../components/table';
import ActionMenu from '../../components/actionmenu';
import { type NewsArticle } from '../../../data/users/marketing/ActualiteData';
import AdminSearch from '../../components/AdminSearch';
import AdminPageHeader from '../../components/PageHeader'
import { useNavigate } from 'react-router-dom';
import { actualiteService } from '../../../api/actualite';
import Loader from '../../../views/components/partials/Loader';


export default function AdminArticle() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [actualites, setActualites] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const PubURL = "http://localhost:8000";

  useEffect(() => {
    actualiteService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.actualites || []);
        setActualites(rawData);
       setTimeout(()=>setLoading(false),1) ;
      })
      .catch(err => {
        console.error("Erreur de récupération:", err);
        setLoading(false);
      });
  }, []);

  const stripHtml = (html: string) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html || "";
    return (tmp.textContent || tmp.innerText || "").replace(/\u00a0/g, " ");
  };

  const filtered = actualites.filter(a => 
    a.titre?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: number, titre: string) => {
    if (window.confirm(`Voulez-vous vraiment supprimer : ${titre} ?`)) {
      try {
        await actualiteService.delete(id);
        setActualites(prev => prev.filter(a => a.id !== id));
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  const columns = [
    { header: "ID", width: "w-[5%]", align: "left" as const },
    { header: "Visuel", width: "w-[10%]", align: "left" as const },
    { header: "Titre de l'Actualité", width: "w-[25%]", align: "left" as const },
    { header: "Résumé", width: "w-[35%]", align: "left" as const },
    { header: "Status", width: "w-[10%]", align: "center" as const },
    { header: "Actions", width: "w-[5%]", align: "right" as const }
  ];

  if (loading) return <Loader/>;

  return (
    <div className="space-y-10 font-sans pb-20">
      <AdminPageHeader 
        titre="Gestion des"
        soustitre="Actualités"
        lien={[{ label: "Tableau de bord", path: "/admin" }]}
        currentPage="Actualités"
        buttonLabel="Nouvelle Actualité"
        buttonPath="/admin/actualite/ajouter"
      />

      <AdminSearch 
        placeholder="Rechercher par titre..." 
        value={searchTerm} 
        onChange={setSearchTerm} 
      />
        
      <DataTable<NewsArticle>
        columns={columns}
        data={filtered}
        renderRow={(actu) => (
          <>
            <td className="p-6 text-left font-bold text-gray-400 text-[12px]">#{actu.id}</td>
            
            <td className="p-6 text-left">
              <div className="w-14 h-14 rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-gray-100">
                <img 
                  src={actu.image.startsWith('http') ? actu.image : `${PubURL}${actu.image}`} 
                  className="w-full h-full object-cover" 
                  alt="" 
                  onError={(e) => (e.currentTarget.src = "https://placehold.co/200x150?text=Image")}
                />
              </div>
            </td>
            
            <td className="p-6 text-left">
              <p className="text-[13px] font-bold text-gray-900 uppercase line-clamp-2 tracking-tight leading-snug">
                {actu.titre}
              </p>
            </td>

            <td className="p-6 text-left">
              <p className="text-[12px] text-gray-500 line-clamp-2 leading-relaxed wrap-break-word">
                {stripHtml(actu.description)}
              </p>
            </td>

           

            <td className="p-6 text-center">
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${
                actu.status.toLowerCase() === 'actif' 
                ? 'bg-green-50 text-green-700 border-green-100' 
                : 'bg-red-50 text-red-700 border-red-100'
              }`}>
                {actu.status}
              </span>
            </td>

            <td className="p-6 text-right">
             <ActionMenu 
                onView={() => navigate(`/admin/actualite/detail/${actu.id}`)} 
                onEdit={() => navigate(`/admin/actualite/modifier/${actu.id}`)} 
                onDelete={() => handleDelete(actu.id, actu.titre)} 
              />
            </td>
          </>
        )}
      />
    </div>
  );
}
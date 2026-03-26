import { useState,useEffect } from 'react';
import DataTable from '../../components/table';
import ActionMenu from '../../components/actionmenu';
import {type MarketingAd } from '../../../data/users/marketing/pubdata';
import AdminSearch from '../../components/AdminSearch';
import AdminPageHeader from '../../components/PageHeader'
import { useNavigate } from 'react-router-dom';
import { pubService } from '../../../api/pub';

export default function AdminPublicite() {
  const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [pubs, setPubs] = useState<MarketingAd[]>([]); 
    const PubURL ="http://localhost:8000";

  // CHARGEMENT DES DONNÉES
  useEffect(() => {
    pubService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.pubs || []);
        setPubs(rawData);
      })
      .catch(err => {
        console.error("Erreur de récupération:", err);
      
      });
  }, []);

    const handleDelete = async (id: number, nom: string) => {
      const confirmDelete = window.confirm(`Voulez-vous vraiment supprimer la publicité "${nom}" ?`);
      if (confirmDelete) {
        try {
          await pubService.delete(id);
          setPubs(prevPubs => prevPubs.filter(p => p.id !== id));
          alert("publicité supprimée avec succès !");
        } catch (error) {
          console.error("Erreur lors de la suppression:", error);
          alert("Une erreur est survenue lors de la suppression.");
        }
      }
    };
  // FILTRAGE (Recherche par titre )
  const filtered = pubs.filter(a => 
    a.titre?.toLowerCase().includes(searchTerm.toLowerCase())   );

  const columns = [
    { header: "N*", width: "w-[2%]", align: "left" as const },
    { header: "Visuel", width: "w-[10%]", align: "left" as const },
    { header: "Titre", width: "w-[15%]", align: "left" as const },
    {header: "Description", width: "w-[28%]", align: "left" as const},
    { header: "Date Debut", width: "w-[15%]", align: "left" as const },
    { header: "Date Fin", width: "w-[15%]", align: "left" as const },
    { header: "Status", width: "w-[15%]", align: "left" as const },
    { header: "Actions", width: "w-[15%]", align: "right" as const }
  ];

  return (
    <div className="space-y-10 font-sans pb-20">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Gestion des"
        soustitre="Publicités"
        lien={[{ label: "Tableau de bord", path: "/admin" }]}
        currentPage="Publicités"
        buttonLabel="Nouvelle Publicité"
        buttonPath="/admin/publicite/ajouter"
      />

      {/* RECHERCHE */}
      <AdminSearch 
        placeholder="Rechercher par titre " 
        value={searchTerm} 
        onChange={setSearchTerm} 
      />
        

      {/* TABLEAU */}
      <DataTable<MarketingAd>
        columns={columns}
        data={filtered}
        renderRow={(pub) => (
          <>
            <td className="p-6 text-left font-semibold text-gray-900 text-[13px]">{pub.id}</td>
            
            <td className="p-6 text-left">
              <div className="w-16 h-12 rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                <img src={`${PubURL}${pub.image}`} className="w-full h-full object-cover" alt="" />
              </div>
            </td>
            
            <td className="p-6 text-left">
              <p className="text-[13px] font-semibold text-gray-900 uppercase font-narrow line-clamp-1 tracking-tight">
                {pub.titre}
              </p>
            </td>
             <td className="p-6 text-left">
              <p className="text-[13px] font-semibold text-gray-900 uppercase font-narrow line-clamp-1 tracking-tight">
                {pub.description}
              </p>
            </td>

            <td className="p-6 text-left">
              <div className="flex items-center gap-2 text-gray-900 font-semibold text-[11px] uppercase">
                {pub.date_debut}
              </div>
            </td>
            <td className="p-6 text-left">
              <div className="flex items-center gap-2 text-gray-900 font-semibold text-[11px] uppercase">
                {pub.date_fin}
              </div>
            </td>
            <td className="p-6 text-center">
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                pub.status.toLowerCase() === 'actif' 
                ? 'bg-green-50 text-green-700' 
                : 'bg-red-50 text-red-700'
              }`}>
                {pub.status}
              </span>
            </td>

            <td className="p-6 text-right">
              <ActionMenu 
                onView={() => navigate(`/admin/publicite/detail/${pub.id}`)}
                 onEdit={() => navigate(`/admin/publicite/modifier/${pub.id}`)}
                  onDelete={() => handleDelete(pub.id, pub.titre)} 
              />
            </td>
          </>
        )}
      />
    </div>
  );
}
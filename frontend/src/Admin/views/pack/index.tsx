import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from '../../components/table';
import ActionMenu from '../../components/actionmenu';
import AdminSearch from '../../components/AdminSearch';
import AdminPageHeader from '../../components/PageHeader';
import { packService } from '../../../api/pack';
import { type Pack } from '../../../data/users/produit/packagesData';
import Loader from '../../../views/components/partials/Loader';

export default function AdminPacks() {
  const navigate = useNavigate();
  const [packs, setPacks] = useState<Pack[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleDelete = async (id: number, nom: string) => {
    const confirmDelete = window.confirm(`Voulez-vous vraiment supprimer le pack "${nom}" ?`);
    if (confirmDelete) {
      try {
        await packService.delete(id);
        setPacks(prevPacks => prevPacks.filter(p => p.id !== id));
        alert("Pack supprimé avec succès !");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };
  // CHARGEMENT DES DONNÉES
  useEffect(() => {
    packService.getAll()
      .then(data => {
         console.log("Données reçues du serveur :", data);
        setPacks(data);
       setTimeout(()=>setLoading(false),1) 
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filtered = Array.isArray(packs) 
  ? packs.filter(p => p.nom.toLowerCase().includes(searchTerm.toLowerCase()))
  : [];
  
  const currentItems = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const columns = [
  { header: "ID", width: "w-[5%]", align: "left" as const },
  { header: "Nom du pack", width: "w-[15%]", align: "left" as const },
  { header: "Produits inclus", width: "w-[25%]", align: "left" as const },
  { header: "Type / Profil", width: "w-[20%]", align: "left" as const },
  { header: "Status", width: "w-[15%]", align: "center" as const },
  { header: "Actions", width: "w-[10%]", align: "right" as const }
];

  if (loading) return <Loader/>

  return (
    <div className="space-y-10 font-sans pb-20">
      <AdminPageHeader 
        titre="Gestion des"
        soustitre="Packs"
        lien={[{ label: "Tableau de bord", path: "/admin" }]}
        currentPage="Packs"
        buttonLabel="Nouveau pack"
        buttonPath="/admin/pack/ajouter"
      />

      <AdminSearch 
        placeholder="Rechercher un pack " 
        value={searchTerm} 
        onChange={(val) => { setSearchTerm(val); setCurrentPage(1); }} 
      />

      <DataTable<Pack>
        columns={columns}
        data={currentItems}
        renderRow={(pack) => (
          <>
            <td className="p-6 text-left font-semibold text-gray-900 text-[13px]">#{pack.id}</td>
            
            <td className="p-6 text-left">
              <p className="text-[13px] font-black text-gray-900 uppercase tracking-tight">
                {pack.nom}
              </p>
            </td>

            {/* --- NOUVELLE CELLULE : LISTE DES PRODUITS --- */}
            <td className="p-6 text-left">
              <div className="flex flex-wrap gap-1.5 max-w-62.5">
                {pack.produits && pack.produits.length > 0 ? (
                  pack.produits.map((prod) => (
                    <span 
                      key={prod.id} 
                      className="inline-block px-2 py-0.5 bg-gray-50 border border-gray-200 text-gray-500 text-[9px] font-bold rounded uppercase tracking-tighter"
                      title={prod.type} // Affiche le type au survol (CARTE, COMPTE, etc.)
                    >
                      {prod.nom}
                    </span>
                  ))
                ) : (
                  <span className="text-[10px] text-gray-400 italic">Aucun service lié</span>
                )}
              </div>
            </td>

            <td className="p-6 text-left">
              <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-[#2A8A42] uppercase italic">
                    {pack.type_client}
                  </span>
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
                      {pack.profil}
                  </span>
              </div>
            </td>

            <td className="p-6 text-center">
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                pack.status === 'inactif' ? 'bg-red-50 text-[#862333]' : 'bg-green-50 text-[#2A8A42]'
              }`}>
                {pack.status}
              </div>
            </td>

            <td className="p-6 text-right">
              <ActionMenu 
                onView={() => navigate(`/admin/pack/detail/${pack.id}`)} 
                onEdit={() => navigate(`/admin/pack/modifier/${pack.id}`)} 
                onDelete={() => handleDelete(pack.id, pack.nom)}
              />
            </td>
          </>
        )}
      />
    </div>
  );
}
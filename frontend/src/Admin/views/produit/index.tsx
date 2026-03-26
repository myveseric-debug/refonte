import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from '../../components/table';
import ActionMenu from '../../components/actionmenu';
import AdminSearch from '../../components/AdminSearch';
import AdminPageHeader from '../../components/PageHeader';
import { produitService } from '../../../api/produit';
import { type Produit } from '../../../data/users/produit/packagesData';
import Loader from '../../../views/components/partials/Loader';

export default function AdminProduits() {
  const navigate = useNavigate();
  const [produits, setProduits] = useState<Produit[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleDelete = async (id: number, nom: string) => {
    const confirmDelete = window.confirm(`Voulez-vous vraiment supprimer le produit "${nom}" ?`);
    if (confirmDelete) {
      try {
        await produitService.delete(id);
        setProduits(prevProduits => prevProduits.filter(p => p.id !== id));
        alert("Produit supprimé avec succès !");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };
  // CHARGEMENT DES DONNÉES
  useEffect(() => {
    produitService.getAll()
      .then(data => {
        setProduits(data);
       setTimeout(()=>setLoading(false),1) 
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filtered = Array.isArray(produits) 
    ? produits.filter(p => p.nom.toLowerCase().includes(searchTerm.toLowerCase()))
    : [];

  const currentItems = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const columns = [
    { header: "ID", width: "w-[10%]", align: "left" as const },
    { header: "Nom du Produit", width: "w-[30%]", align: "left" as const },
    { header: "Type", width: "w-[20%]", align: "left" as const },
    { header: "Status", width: "w-[20%]", align: "center" as const },
    { header: "Actions", width: "w-[20%]", align: "right" as const }
  ];

  if (loading) return <Loader/>

  return (
    <div className="space-y-10 font-sans pb-20">
      <AdminPageHeader 
        titre="Gestion du"
        soustitre="Catalogue"
        lien={[{ label: "Tableau de bord", path: "/admin" }]}
        currentPage="Produits"
        buttonLabel="Nouveau Produit"
        buttonPath="/admin/produit/ajouter"
      />

      <AdminSearch 
        placeholder="Rechercher un produit (Carte, Compte...)" 
        value={searchTerm} 
        onChange={(val) => { setSearchTerm(val); setCurrentPage(1); }} 
      />

      <DataTable<Produit>
        columns={columns}
        data={currentItems}
        renderRow={(produit) => (
          <>
            <td className="p-6 text-left font-semibold text-gray-900 text-[13px]">#{produit.id}</td>
            <td className="p-6 text-left">
              <p className="text-[13px] font-black text-gray-900 uppercase tracking-tight">
                {produit.nom}
              </p>
            </td>
            <td className="p-6 text-left">
              <span className="text-[11px] font-bold text-gray-500 uppercase bg-gray-100 px-3 py-1 rounded-md">
                {produit.type}
              </span>
            </td>
            <td className="p-6 text-center">
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                produit.status === 'inactif' ? 'bg-red-50 text-[#862333]' : 'bg-green-50 text-[#2A8A42]'
              }`}>
                {produit.status}
              </div>
            </td>
            <td className="p-6 text-right">
              <ActionMenu 
                onView={() => navigate(`/admin/produit/detail/${produit.id}`)} 
                onEdit={() => navigate(`/admin/produit/modifier/${produit.id}`)} 
                onDelete={() => handleDelete(produit.id, produit.nom)}
              />
            </td>
          </>
        )}
      />
    </div>
  );
}
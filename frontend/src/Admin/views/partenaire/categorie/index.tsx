import { useState ,useEffect} from 'react';
import AdminPageHeader from '../../../components/PageHeader';
import AdminSearch from '../../../components/AdminSearch';
import DataTable from '../../../components/table';
import ActionMenu from '../../../components/actionmenu';
import  {type CategoriePartenaire } from '../../../../data/users/service/transfersData';
import Loader from '../../../../views/components/partials/Loader';
import { categoriePartenaireService } from '../../../../api/Categoriepartenaire';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminPartnerCategory() {
    const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<CategoriePartenaire[]>([]);
  const [loading, setLoading] = useState(true);

  const filtered = categories.filter(c => 
    c.intitule.toLowerCase().includes(query.toLowerCase())
  );

  const handleDelete = async (id: number, nom: string) => {
  const confirmDelete = window.confirm(`Voulez-vous vraiment supprimer la catégorie "${nom}" ?`);
  
  if (confirmDelete) {
    try {
      await categoriePartenaireService.delete(id);
      setCategories(prevCategories => prevCategories.filter(p => p.id !== id));
      alert("Catégorie supprimée avec succès !");
      
    } catch (err: unknown) { 
      console.error("Erreur lors de la suppression:", err);
      if (axios.isAxiosError(err)) {
        const serverMessage = err.response?.data?.message;
        alert(serverMessage || "Une erreur est survenue sur le serveur.");
      } else {
        alert("Une erreur technique est survenue.");
      }
    }
  }
};
  useEffect(() => {
  categoriePartenaireService.getAll()
        .then(data => {
        const rawData = Array.isArray(data) ? data : (data.categories || []);
        setCategories(rawData);
        setTimeout(() =>setLoading(false))
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }, []);

  const columns = [
    { header: "N*", width: "w-[20%]", align: "left" as const },
    { header: "Intitulé de catégorie", width: "w-[50%]", align: "left" as const },
    { header: "Statut", width: "w-[20%]", align: "left" as const },
    { header: "Actions", width: "w-[10%]", align: "right" as const }
  ];

if(loading) return <Loader/>

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader 
        titre="Catégories de"
        soustitre="Partenaires"
        lien={[{ label: "Dashboard", path: "/admin" }]}
        currentPage="Catégories"
        buttonLabel="Nouvelle catégorie"
        buttonPath="/admin/categorie_partenaire/ajouter"
         
      />
      

      <AdminSearch placeholder="Rechercher une catégorie..." value={query} onChange={setQuery} />

      <DataTable<CategoriePartenaire>
        columns={columns}
        data={filtered}
        renderRow={(cat) => (
          <>
            <td className="p-6 text-left ">{cat.id}</td>
            <td className="p-6 text-left">
              <span className="text-[12px] font-semibold text-gray-800 uppercase font-narrow tracking-tight">
                {cat.intitule}
              </span>
            </td>
            <td className="p-6 text-left">
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                  cat.status.toLowerCase() === 'actif' 
                  ? 'bg-green-50 text-green-700' 
                  : 'bg-red-50 text-red-700'
                }`}>
                  {cat.status}
                </span>
              </td>
            <td className="p-6 text-right">
              <ActionMenu 
                onView={() => navigate(`/admin/categorie_partenaire/detail/${cat.id}`)} 
                onEdit={() => navigate(`/admin/categorie_partenaire/modifier/${cat.id}`)} 
                onDelete={() => handleDelete(cat.id, cat.intitule)}
              />           
             </td>
          </>
        )}
      />
    </div>
  );
}
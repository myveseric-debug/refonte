import { useState, useEffect } from 'react';
import DataTable from '../../components/table';
import ActionMenu from '../../components/actionmenu';
import AdminSearch from '../../components/AdminSearch';
import AdminPageHeader from '../../components/PageHeader'
import { useNavigate } from 'react-router-dom';
import Loader from '../../../views/components/partials/Loader';
import {type Carte} from'../../../data/users/produit/cardsData'
import { carteService } from '../../../api/carte';

export default function AdminCarte() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [cartes, setCartes] = useState<Carte[]>([]);
  const [loading, setLoading] = useState(true);
  const PubURL = "http://localhost:8000";

  // CHARGEMENT DES DONNÉES
  useEffect(() => {
    carteService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.cartes || []);
        setCartes(rawData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur de récupération:", err);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id: number, nom: string) => {
      const confirmDelete = window.confirm(`Voulez-vous vraiment supprimer la Carte "${nom}" ?`);
      if (confirmDelete) {
        try {
          await carteService.delete(id);
          setCartes(prevCartes => prevCartes.filter(p => p.id !== id));
          alert("carte supprimée avec succès !");
        } catch (error) {
          console.error("Erreur lors de la suppression:", error);
          alert("Une erreur est survenue lors de la suppression.");
        }
      }
    };

  // FONCTION POUR NETTOYER LE HTML (Pour l'aperçu dans le tableau)
  const stripHtml = (html: string) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html || "";
    return tmp.textContent || tmp.innerText || "";
  };

  // FILTRAGE
  const filtered = cartes.filter(a => 
    a.nom?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: "N*", width: "w-[5%]", align: "left" as const },
    { header: "Visuel", width: "w-[12%]", align: "left" as const },
    { header: "Nom", width: "w-[20%]", align: "left" as const },
    { header: "Description", width: "w-[20%]", align: "left" as const },
    { header: "Type", width: "w-[20%]", align: "left" as const },
    { header: "Status", width: "w-[10%]", align: "center" as const },
    { header: "Actions", width: "w-[10%]", align: "right" as const }
  ];

  if (loading) return <Loader/>;

  return (
    <div className="space-y-10 font-sans pb-20">
      
      <AdminPageHeader 
        titre="Gestion des"
        soustitre="Cartes"
        lien={[{ label: "Tableau de bord", path: "/admin" }]}
        currentPage="Cartes"
        buttonLabel="Nouvelle Carte"
        buttonPath="/admin/carte/ajouter"
      />

      <AdminSearch 
        placeholder="Rechercher par nom..." 
        value={searchTerm} 
        onChange={setSearchTerm} 
      />
        
      <DataTable<Carte>
        columns={columns}
        data={filtered}
        renderRow={(actu) => (
          <>
            <td className="p-6 text-left font-bold text-gray-400 text-[13px]">{actu.id}</td>
            
            <td className="p-6 text-left">
              <div className="w-16 h-12 rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                <img 
                  src={actu.image.startsWith('http') ? actu.image : `${PubURL}${actu.image}`} 
                  className="w-full h-full object-cover" 
                  alt="" 
                  onError={(e) => (e.currentTarget.src = "https://placehold.co/200x150?text=Actu")}
                />
              </div>
            </td>
            
            <td className="p-6 text-left">
              <p className="text-[13px]  text-gray-900 uppercase line-clamp-1 tracking-tight">
                {actu.nom}
              </p>
            </td>

            <td className="p-6 text-left">
              <p className="text-[13px]  line-clamp-2 leading-relaxed ">
                {stripHtml(actu.description)}
              </p>
            </td>

            <td className="p-6 text-left">
              <div className="flex items-center gap-2 text-[13px] uppercase">
                {actu.type_carte}
              </div>
            </td>
            <td className="p-6 text-center">
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                actu.status.toLowerCase() === 'actif' 
                ? 'bg-green-50 text-green-700' 
                : 'bg-red-50 text-red-700'
              }`}>
                {actu.status}
              </span>
            </td>

            <td className="p-6 text-right">
              <ActionMenu 
                onView={() => navigate(`/admin/carte/detail/${actu.id}`)} 
                onEdit={() => navigate(`/admin/carte/modifier/${actu.id}`)} 
                onDelete={() => handleDelete(actu.id, actu.nom)} 
              />
            </td>
          </>
        )}
      />
    </div>
  );
}
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../Admin/components/PageHeader';
import AdminSearch from '../../../Admin/components/AdminSearch';
import DataTable from '../../../Admin/components/table';
import ActionMenu from '../../../Admin/components/actionmenu';
import { type HeroSlide } from '../../../../src/data/users/herodata';
import { Monitor } from 'lucide-react';
import { bannerService } from '../../../api/banner';
import Loader from '../../../views/components/partials/Loader';

export default function AdminSlides() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [banners, setBanners] = useState<HeroSlide[]>([]); 

  // CHARGEMENT DES DONNÉES
  useEffect(() => {
    bannerService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.banners || []);
        setBanners(rawData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur de récupération:", err);
        setLoading(false);
      });
  }, []);

  // FILTRAGE (Recherche par titre OU par page)
  const filtered = banners.filter(a => 
    a.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.page?.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const columns = [   
    { header: "N*", width: "w-[5%]", align: "left" as const },
    { header: "Visuel", width: "w-[15%]", align: "left" as const },
    { header: "Titre & Page", width: "w-[25%]", align: "left" as const },
    { header: "Description", width: "w-[30%]", align: "left" as const },
    { header: "Type", width: "w-[10%]", align: "center" as const },
    { header: "Statut", width: "w-[10%]", align: "center" as const },
    { header: "Actions", width: "w-[5%]", align: "right" as const }
  ];

  if (loading) return <Loader/>;
 const handleDelete = async (id: number, titre: string) => {
    const confirmDelete = window.confirm(`Voulez-vous vraiment supprimer l'affiche' "${titre}" ?`);
    if (confirmDelete) {
      try {
        await bannerService.delete(id);
        setBanners(prevBanners => prevBanners.filter(p => p.id !== id));
        alert("Banner supprimé avec succès !");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };
  return (
    <div className="space-y-8 font-sans pb-20">
      <PageHeader 
        titre="Gestion des"
        soustitre="Bannières & Héros"
        lien={[{ label: "Dashboard", path: "/admin" }]}
        currentPage="Bannières"
        buttonLabel="Nouvelle Bannière"
        buttonPath="/admin/banniere/ajouter"
      />

      <AdminSearch 
        placeholder="Rechercher par titre ou par page (ex: home)..." 
        value={searchTerm} 
        onChange={setSearchTerm} 
      />

      <DataTable<HeroSlide>
        columns={columns}
        data={filtered}
        renderRow={(banner) => (
          <>
            <td className="p-6 text-xs font-bold text-gray-500">{banner.id}</td>
            
            <td className="p-6">
              <div className="w-20 h-12 rounded-lg overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                <img 
                  src={`http://localhost:8000${banner.image}`} 
                  className="w-full h-full object-cover" 
                  alt="" 
                  onError={(e) => (e.currentTarget.src = "https://placehold.co/200x100?text=Erreur+Image")}
                />
              </div>
            </td>

            <td className="p-6">
              <div className="space-y-1">
                <p className="text-sm font-bold text-gray-800 font-narrow tracking-tight uppercase line-clamp-1">
                  {banner.titre}
                </p>
                <p className="text-[10px] font-black text-[#2A8A42] uppercase tracking-widest flex items-center gap-1">
                   <Monitor size={10} /> Page : {banner.page}
                </p>
              </div>
            </td>

            <td className="p-6">
               <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                 {banner.description}
               </p>
            </td>

            <td className="p-6 text-center">
               <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                 banner.type?.toLowerCase().includes('caroussel') || banner.type?.toLowerCase().includes('carousel')
                 ? 'bg-blue-50 text-blue-600' 
                 : 'bg-orange-50 text-orange-700'
               }`}>
                 {banner.type}
               </span>
            </td>

            <td className="p-6 text-center">
               <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                 banner.status?.toLowerCase() === 'inactif' 
                 ? 'bg-red-50 text-red-700' 
                 : 'bg-green-50 text-green-700'
               }`}>
                 {banner.status}
               </span>
            </td>

            <td className="p-6 text-right">
              <ActionMenu 
                onView={() => navigate(`/admin/banniere/detail/${banner.id}`)}
                onEdit={() => navigate(`/admin/banniere/modifier/${banner.id}`) }
                onDelete={() => handleDelete(banner.id, banner.titre)} 
              />
            </td>
          </>
        )}
      />
    </div>
  );
}
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminPageHeader from '../../../components/PageHeader';
import DataTable from '../../../components/table';
import ActionMenu from '../../../components/actionmenu';
import { type PartenaireService } from '../../../../data/users/service/transfersData';
import { Landmark, } from 'lucide-react';
import AdminSearch from '../../../components/AdminSearch';
import { partenairesService } from '../../../../api/partenaire';
import Loader from '../../../../views/components/partials/Loader';

export default function AdminPartner() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [partenaires, setPartenaires] = useState<PartenaireService[]>([]);
  const [loading, setLoading] = useState(true);
  

  const API_URL = "http://localhost:8000";

  useEffect(() => {
    partenairesService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.partenaires || []);
        setPartenaires(rawData);
        setTimeout(()=>setLoading(false),1)
      })
      .catch(err => {
        console.error("Erreur récupération partenaires:", err);
        setLoading(false);
      });
  }, []);



  const filtered = partenaires.filter(p => 
    p.nom.toLowerCase().includes(query.toLowerCase()) ||
    (p.categorie?.intitule && p.categorie.intitule.toLowerCase().includes(query.toLowerCase()))
  );

  const columns = [
    { header: "Visuel", width: "w-[10%]", align: "center" as const },
    { header: "Partenaire", width: "w-[20%]", align: "left" as const },
    { header: "Catégorie ", width: "w-[20%]", align: "left" as const },
    { header: "Type", width: "w-[15%]", align: "left" as const },
    { header: "Statut", width: "w-[15%]", align: "center" as const },
    { header: "Actions", width: "w-[5%]", align: "right" as const }
  ];

  if (loading) return <Loader/>;

  return (
    <>
     <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader 
        titre="Répertoire des"
        soustitre="Partenaires"
        lien={[{ label: "Dashboard", path: "/admin" }]}
        currentPage="Partenaires"
        buttonLabel="Ajouter un partenaire"
        buttonPath="/admin/partenaire/ajouter"
      />

      <AdminSearch placeholder="Rechercher par nom ou catégorie..." value={query} onChange={setQuery} />

      <DataTable<PartenaireService>
        columns={columns}
        data={filtered}
        renderRow={(partenaire) => (
          <>
            {/* 1. VISUEL */}
            <td className="p-6">
              <div className="w-16 h-12 bg-white rounded-lg border border-gray-100 flex items-center justify-center p-1.5 shadow-sm">
                {partenaire.logo ? (
                  <img 
                    src={partenaire.logo.startsWith('http') ? partenaire.logo : `${API_URL}${partenaire.logo}`} 
                    className="max-h-full max-w-full object-contain" 
                    alt="" 
                  />
                ) : (
                  <Landmark className="text-gray-300" size={20} />
                )}
              </div>
            </td>

            {/* 2. IDENTITÉ */}
            <td className="p-6">
              <div className="space-y-1">
                <p className="text-[12px]  font-semibold uppercase tracking-tight">
                  {partenaire.nom}
                </p>
              </div>
            </td>

            {/* 3. CLASSIFICATION & AFFICHAGE */}
            <td className="p-6">
              <div className="flex flex-col gap-2">
                {/* Badge Catégorie */}
                <span className="text-[10px] font-black text-[#2A8A42] uppercase tracking-widest flex items-center gap-1.5">
                   {partenaire.categorie.intitule ? partenaire.categorie.intitule : "Chargement..."}
                </span>
              </div>
            </td>
            <td className="p-6">
              <div className="space-y-1">
                <p className="text-[12px]  font-semibold tracking-widest ">
                  {partenaire.type_affichage}
                </p>
              </div>
            </td>

            {/* 4. STATUT */}
            <td className="p-6 text-center">
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter ${
                partenaire.status?.toLowerCase() === 'inactif' 
                ? 'bg-red-50 text-red-600 border border-red-100' 
                : 'bg-green-50 text-green-700 border border-green-100'
              }`}>
                {partenaire.status || 'actif'}
              </span>
            </td>

            {/* 5. ACTIONS */}
            <td className="p-6 text-right">
              <ActionMenu 
                onView={() => navigate(`/admin/partenaire/detail/${partenaire.id}`)} 
                onEdit={() => navigate(`/admin/partenaire/modifier/${partenaire.id}`)} 
                onDelete={() => {/* Logique de suppression */}} 
              />
            </td>
          </>
        )}
      />
    </div>
    </>
   
  );
}
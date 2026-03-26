import { useState,useEffect } from 'react';
import DataTable from '../../components/table';
import { type FaqItem } from '../../../data/users/home/faqData';
import ActionMenu from '../../components/actionmenu';
import AdminSearch from '../../components/AdminSearch';
import AdminPageHeader from '../../components/PageHeader'
import { faqService } from '../../../api/faq';
import { useNavigate } from 'react-router-dom';
import Loader from '../../../views/components/partials/Loader';

export default function AdminFAQ() {
  const navigate = useNavigate();
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

const filtered = Array.isArray(faqs) 
    ? faqs.filter(a => a.question.toLowerCase().includes(searchTerm.toLowerCase()))
    : [];
      const currentItems = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

   // CHARGEMENT DES DONNÉES
  useEffect(() => {
    faqService.getAll()
      .then(data => {
        setFaqs(data);
       setTimeout(() =>setLoading(false),1 )
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

   const handleDelete = async (id: number, nom: string) => {
    const confirmDelete = window.confirm(`Voulez-vous vraiment supprimer le faq "${nom}" ?`);
    if (confirmDelete) {
      try {
        await faqService.delete(id);
        setFaqs(prevFaqs => prevFaqs.filter(p => p.id !== id));
        alert("Faq supprimé avec succès !");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };
 

  const columns = [
    { header: "N*", width: "w-[10%]", align: "left" as const },
    { header: "Question", width: "w-[3  0%]", align: "left" as const },
    {header: "Reponse", width: "w-[30%]", align: "left" as const},
    {header: "Status", width: "w-[0%]", align: "center" as const},
    { header: "Actions", width: "w-[10%]", align: "right" as const }
  ];

   if (loading) return <Loader/>;

  return (
    <div className="space-y-10 font-sans pb-20">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Gestion des"
        soustitre="FAQ"
        lien={[{ label: "Tableau de bord", path: "/admin" }]}
        currentPage="FAQ"
        buttonLabel="Nouvelle question"
        buttonPath="/admin/faq/ajouter"
      />

      {/* RECHERCHE */}
      <AdminSearch 
        placeholder="Rechercher une question..." 
        value={searchTerm} 
        onChange={(val) => { setSearchTerm(val); setCurrentPage(1); }} 
      />
        

      {/* TABLEAU */}
      <DataTable<FaqItem>
        columns={columns}
        data={currentItems}
        renderRow={(faq) => (
          <>
            <td className="p-6 text-left font-semibold text-gray-900 text-[13px]">{faq.id}</td>
            
            
            
            <td className="p-6 text-left">
              <p className="text-[13px] font-semibold text-gray-900 uppercase font-narrow line-clamp-1 tracking-tight">
                {faq.question}
              </p>
            </td>
             <td className="p-6 text-left">
              <p className="text-[13px] font-semibold text-gray-900 uppercase font-narrow line-clamp-1 tracking-tight">
                {faq.reponse}
              </p>
            </td>
            <td className="p-6 text-center">
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                faq.status === 'inactif' ? 'bg-red-50 text-[#862333]' : 'bg-green-50 text-[#2A8A42]'
              }`}>
                {faq.status}
              </div>
            </td>

            <td className="p-6 text-right">
              <ActionMenu 
                onView={() => navigate(`/admin/faq/detail/${faq.id}`)} 
                onEdit={() =>  navigate(`/admin/faq/modifier/${faq.id}`)}
                 onDelete={() => handleDelete(faq.id, faq.question)} 
              />
            </td>
          </>
        )}
      />
    </div>
  );
}
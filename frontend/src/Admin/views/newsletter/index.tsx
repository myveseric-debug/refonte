import { useState, useEffect } from 'react';
import { Mail, Trash2, Calendar,  Copy } from 'lucide-react';
import AdminPageHeader from '../../components/PageHeader';
import AdminSearch from '../../components/AdminSearch';
import DataTable from '../../components/table';
import Loader from '../../../views/components/partials/Loader';
import { newsletterService } from '../../../api/newletter';

// Interface pour le typage
export interface Subscriber {
  id: number;
  email: string;
  status: string;
  created_at: string;
}

export default function AdminNewsletter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. CHARGEMENT DES DONNÉES
  useEffect(() => {
    newsletterService.getAll()
      .then(data => {
        // On s'adapte à la structure de retour Laravel (data.subscribers ou data)
        const rawData = Array.isArray(data) ? data : (data.subscribers || []);
        setSubscribers(rawData);
        setTimeout(() => setLoading(false), 500);
      })
      .catch(err => {
        console.error("Erreur chargement abonnés:", err);
        setLoading(false);
      });
  }, []);

  // 2. GESTION DE LA SUPPRESSION
  const handleDelete = async (id: number, email: string) => {
    if (window.confirm(`Supprimer l'abonné ${email} de la liste ?`)) {
      try {
        await newsletterService.delete(id);
        setSubscribers(prev => prev.filter(s => s.id !== id));
      } catch (error) {
        console.error("Erreur suppression:", error);
        alert("Une erreur est survenue.");
      }
    }
  };

  // 3. FONCTIONS UTILES (Copier la liste)
  const copyAllEmails = () => {
    const emails = subscribers.map(s => s.email).join(', ');
    navigator.clipboard.writeText(emails);
    alert("Tous les emails ont été copiés dans le presse-papier !");
  };

  // 4. FILTRAGE
  const filteredSubscribers = subscribers.filter(s => 
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: "ID", width: "w-[10%]", align: "left" as const },
    { header: "Adresse Email", width: "w-[45%]", align: "left" as const },
    { header: "Date d'adhésion", width: "w-[20%]", align: "left" as const },
    { header: "Statut", width: "w-[15%]", align: "center" as const },
    { header: "Actions", width: "w-[10%]", align: "right" as const }
  ];

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 font-sans pb-20">
      
      {/* HEADER */}
      <AdminPageHeader
        titre="Audience"
        soustitre="Newsletter & Diffusion"
        lien={[{ label: "Dashboard", path: "/admin" }]}
        currentPage="Abonnés"
      />

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* RECHERCHE */}
        <div className="flex-1 w-full">
            <AdminSearch
                placeholder="Rechercher un email..."
                value={searchTerm}
                onChange={setSearchTerm}
            />
        </div>

        {/* BOUTONS D'EXPORTATION RAPIDE */}
        <div className="flex gap-3 w-full md:w-auto">
            <button 
                onClick={copyAllEmails}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm"
            >
                <Copy size={14} /> Copier la liste
            </button>
        </div>
      </div>

      {/* TABLEAU */}
      <DataTable<Subscriber>
        columns={columns}
        data={filteredSubscribers}
        renderRow={(sub) => (
          <>
            <td className="p-6 text-gray-400 font-bold text-xs italic">
                #SUB-{sub.id}
            </td>

            <td className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-(--primary-color)">
                    <Mail size={16} />
                </div>
                <p className="text-[13px] font-black text-gray-800 tracking-tight lowercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                    {sub.email}
                </p>
              </div>
            </td>

            <td className="p-6 text-left">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-gray-500">
                <Calendar size={13} className="text-slate-300" />
                {new Date(sub.created_at).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                })}
              </div>
            </td>

            <td className="p-6 text-center">
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${
                sub.status?.toLowerCase() === 'inactif' 
                ? 'bg-rose-50 text-rose-700 border-rose-100' 
                : 'bg-green-50 text-green-700 border-green-100'
              }`}>
                {sub.status || 'actif'}
              </span>
            </td>

            <td className="p-6 text-right">
                <button 
                    onClick={() => handleDelete(sub.id, sub.email)}
                    className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                    title="Supprimer l'abonné"
                >
                    <Trash2 size={18} />
                </button>
            </td>
          </>
        )}
      />

    </div>
  )
}
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2, Building2,  LayoutList, 
  ChevronRight, Calendar, Activity, Handshake, Info, FileText 
} from 'lucide-react';

import AdminPageHeader from '../../../components/PageHeader';
import { partenairesService } from '../../../../api/partenaire';
import Loader from '../../../../views/components/partials/Loader';
import { type PartenaireService } from '../../../../data/users/service/transfersData';

const DataRow = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 group transition-colors hover:bg-slate-50/50 px-2 -mx-2 rounded-lg">
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{label}</span>
      <span className="text-sm font-bold text-slate-700 uppercase italic" style={{ fontFamily: 'var(--font-bange-main)' }}>{value}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
  </div>
);

export default function DetailPartenaire() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [p, setP] = useState<PartenaireService | null>(null);
  const [loading, setLoading] = useState(true);
  const BaseURL = "http://localhost:8000";

  useEffect(() => {
    if (id) {
      partenairesService.getOne(Number(id))
        .then(data => {
          setP(data.partenaire || data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Supprimer définitivement le partenaire "${p?.nom}" ?`)) {
      try {
        await partenairesService.delete(Number(id));
        navigate("/admin/partenaires");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  if (loading) return <Loader />;
  if (!p) return <div className="p-20 text-center font-bold text-slate-400 uppercase tracking-widest">Partenaire introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      <AdminPageHeader 
        titre="Fiche Partenaire"
        soustitre="Réseau Bange"
        lien={[{ label: "Partenaires", path: "/admin/partenaires" }]}
        currentPage={p.nom}
        buttonLabel="Modifier le partenaire"
        buttonPath={`/admin/partenaire/modifier/${p.id}`}
        icon={Edit}
      />

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-(--primary-color) uppercase cursor-pointer transition-colors">
        <ArrowLeft size={16} /> Revenir à la liste
      </button>

      {/* --- SECTION HERO --- */}
      <div className="rounded-2xl p-12 text-white relative overflow-hidden shadow-2xl shadow-green-900/10"
        style={{ background: `linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color1) 100%)` }}>
        
        <div className="absolute w-96 h-96 blur-[120px] -top-25 -right-25 opacity-40" 
             style={{ backgroundColor: p.couleur || 'var(--secondary-color3)' }} />

        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
              <Building2 size={14} />
              <span className="text-[10px] uppercase font-black tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {p.categorie?.intitule}
              </span>
            </div>
            
            <h1 className="text-5xl font-black italic uppercase tracking-tighter" style={{ fontFamily: 'var(--font-bange-main)' }}>
              {p.nom}
            </h1>

            <p className="text-white/90 text-lg italic leading-relaxed max-w-md">
              "{p.introduction || "Partenaire stratégique de Bange Bank."}"
            </p>

            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase border ${
                p.status === 'actif' ? 'bg-white/20 border-white/30' : 'bg-red-500/20 border-red-500/30'
            }`}>
              <div className={`w-2 h-2 rounded-full ${p.status === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              Statut {p.status}
            </div>
          </div>

          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex justify-center">
            {p.logo ? (
                <img src={p.logo.startsWith('http') ? p.logo : `${BaseURL}${p.logo}`} 
                     className="w-48 h-48 object-contain bg-white p-6 rounded-2xl shadow-2xl relative z-10 transform hover:rotate-2 transition-transform" 
                     alt={p.nom} />
            ) : (
                <Handshake size={180} className="text-white/20" strokeWidth={1} />
            )}
          </motion.div>
        </div>
      </div>

      {/* --- GRILLE DE DÉTAILS --- */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* BLOC 1 : DESCRIPTION (VISIBILITÉ ACCRUE) */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <FileText size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">Description Détailée</h3>
          </div>
          
          <div className="space-y-6">
             <div 
        className="text-sm text-slate-600 leading-relaxed border-l-2 border-slate-100 pl-4 prose prose-slate max-w-none"
        style={{ fontFamily: 'var(--font-bange-body)' }}
        dangerouslySetInnerHTML={{ __html: p.description || "Aucune description détaillée." }}
    />

            <div className="pt-6 border-t border-slate-50 space-y-1">
                <DataRow label="ID Partenaire" value={`#PRT-${p.id}`} />
                <DataRow label="Affichage" value={p.type_affichage.replace('_', ' ')} />
            </div>
          </div>
        </div>

        {/* BLOC 2 : CARACTÉRISTIQUES (JSON) */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <LayoutList size={20} style={{ color: 'var(--primary-color)' }} />
             </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">Détails de l'Offre</h3>
          </div>
          
          <div className="space-y-1">
            {p.liste_details && p.liste_details.length > 0 ? (
                p.liste_details.map((item, idx) => (
                    <DataRow key={idx} label={item.libelle} value={item.valeur} />
                ))
            ) : (
                <div className="py-10 text-center">
                    <Info size={24} className="mx-auto text-slate-200 mb-2" />
                    <p className="text-xs text-slate-400 italic">Aucune donnée technique.</p>
                </div>
            )}
          </div>
        </div>

        {/* BLOC 3 : SYSTÈME & ACTIONS */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Activity size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">État & Notes</h3>
          </div>
          
          <div className="bg-slate-50 p-5 rounded-lg border border-slate-100 space-y-4">
              <div className="flex items-center gap-3 text-slate-500">
                  <Calendar size={16} />
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold uppercase text-slate-400">Date d'intégration</span>
                    <span className="text-xs font-bold text-slate-700">
                        {p.created_at ? new Date(p.created_at).toLocaleDateString('fr-FR') : 'Non renseignée'}
                    </span>
                  </div>
              </div>

              {p.texte_pied_page && (
                  <div className="pt-3 border-t border-slate-200">
                      <div className="flex items-center gap-2 mb-2 text-(--primary-color)">
                         <Info size={14} />
                         <span className="text-[9px] font-bold uppercase text-slate-400">Pied de page</span>
                      </div>
                      <p className="text-xs text-slate-600 italic leading-snug">{p.texte_pied_page}</p>
                  </div>
              )}
          </div>

          <button 
            onClick={handleDelete} 
            className="w-full py-4 rounded-lg text-white font-bold text-xs uppercase bg-red-600 hover:bg-red-700 transition-all shadow-lg shadow-red-200 cursor-pointer flex justify-center gap-2 active:scale-95"
          >
            <Trash2 size={16} /> Révoquer le partenaire
          </button>
        </div>

      </div>
    </div>
  );
}
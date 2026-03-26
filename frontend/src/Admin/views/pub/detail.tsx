import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2, Bell, Globe, 
  ChevronRight, Calendar, Activity, FileText, Info 
} from 'lucide-react';

import AdminPageHeader from '../../components/PageHeader';
import { pubService } from '../../../api/pub';
import { type MarketingAd } from '../../../data/users/marketing/pubdata';
import Loader from '../../../views/components/partials/Loader';

// --- UI COMPONENTS RÉUTILISABLES ---

const DataRow = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 group transition-colors hover:bg-slate-50/50 px-2 -mx-2 rounded-lg">
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{label}</span>
      <span className="text-sm font-bold text-slate-700" style={{ fontFamily: 'var(--font-bange-main)' }}>{value}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
  </div>
);

export default function DetailPublicite() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pub, setPub] = useState<MarketingAd | null>(null);
  const [loading, setLoading] = useState(true);
  const BaseURL = "http://localhost:8000";

  useEffect(() => {
    if (id) {
      pubService.getOne(Number(id))
        .then(data => {
          setPub(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Voulez-vous vraiment supprimer la campagne "${pub?.titre}" ?`)) {
      try {
        await pubService.delete(Number(id));
        navigate("/admin/publicite");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  if (loading) return <Loader />;
  if (!pub) return <div className="p-20 text-center font-bold text-slate-400">Campagne introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Fiche Campagne"
        soustitre="Marketing & Promotion"
        lien={[{ label: "Publicités", path: "/admin/publicite" }]}
        currentPage={pub.titre}
        buttonLabel="Modifier la campagne"
        buttonPath={`/admin/publicite/modifier/${pub.id}`}
        icon={Edit}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-(--primary-color) transition-colors uppercase tracking-widest cursor-pointer"
      >
        <ArrowLeft size={16} /> Retour à la liste
      </button>

      {/* HERO SECTION */}
      <div 
        className="rounded-2xl p-12 text-white relative overflow-hidden shadow-2xl shadow-green-900/10"
        style={{
          background: `linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color1) 100%)`
        }}
      >
        <div 
          className="absolute w-96 h-96 blur-[120px] -top-25 -right-25 opacity-40"
          style={{ backgroundColor: 'var(--secondary-color3)' }}
        />

        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
              <Bell size={14} className="text-white" />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>
                CAMPAGNE EN COURS
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight italic uppercase leading-tight" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {pub.titre}
              </h1>
              <p className="text-white/80 max-w-md text-lg leading-relaxed font-medium italic">
                Aperçu du message publicitaire diffusé sur les plateformes Bange.
              </p>
            </div>

            <div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: pub.status.toLowerCase() === 'actif' ? 'rgba(255,255,255,0.2)' : '#fee2e230',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <div className={`w-2 h-2 rounded-full ${pub.status.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              STATUT {pub.status}
            </div>
          </div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex justify-center"
          >
            <div className="relative group">
                <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" />
                <img 
                    src={pub.image.startsWith('http') ? pub.image : `${BaseURL}${pub.image}`}
                    className="w-full max-w-md relative z-10 rounded-2xl border-4 border-white/20 drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform group-hover:scale-105 transition-transform duration-700"
                    alt={pub.titre}
                />
            </div>
          </motion.div>
        </div>
      </div>

      {/* INFO GRID */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* INDEXATION BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Calendar size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Calendrier</h3>
          </div>

          <div className="space-y-1">
            <DataRow label="ID Campagne" value={`#PUB-${pub.id}`} />
            <DataRow label="Date Début" value={pub.date_debut} />
            <DataRow label="Date Fin" value={pub.date_fin} />
          </div>
        </div>

        {/* CONTENT BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <FileText size={20} style={{ color: 'var(--primary-color)' }} />
             </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Message</h3>
          </div>

          <div 
            className="text-sm text-slate-600 leading-relaxed border-l-2 border-slate-100 pl-4 prose prose-slate max-w-none italic wrap-break-word"
            dangerouslySetInnerHTML={{ __html: pub.description || "Aucun contenu disponible." }}
          />
        </div>

        {/* SYSTEM DATA */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Activity size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>État Système</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-4">
                <div className="flex items-center gap-3 text-slate-500">
                    <Globe size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Statut</span>
                        <span className="text-sm font-bold text-slate-700">{`${pub.status}`}</span>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                    <Info size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Dernière modification</span>
                        <span className="text-sm font-semibold text-slate-700 italic">
                             {pub.updated_at ? new Date(pub.updated_at).toLocaleDateString('fr-FR') : "Donnée système"}
                        </span>
                    </div>
                </div>
            </div>
          </div>

          <button 
            onClick={handleDelete}
            className="mt-6 w-full py-4 rounded-lg text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-200 cursor-pointer"
            style={{ backgroundColor: '#dc2626' }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#b91c1c')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#dc2626')}
          >
            <Trash2 size={16} />
            Supprimer la campagne
          </button>
        </div>

      </div>
    </div>
  );
}
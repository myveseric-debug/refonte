import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2, Newspaper, Tag, Info, 
  ChevronRight, Calendar, Activity, FileText, Globe
} from 'lucide-react';

import AdminPageHeader from '../../components/PageHeader';
import { actualiteService } from '../../../api/actualite';
import { type NewsArticle } from '../../../data/users/marketing/ActualiteData';
import Loader from '../../../views/components/partials/Loader';

// --- UI COMPONENTS RÉUTILISABLES (Standardisés) ---

const DataRow = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 group transition-colors hover:bg-slate-50/50 px-2 -mx-2 rounded-lg">
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{label}</span>
      <span className="text-sm font-bold text-slate-700" style={{ fontFamily: 'var(--font-bange-main)' }}>{value}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
  </div>
);

export default function DetailActualite() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const BaseURL = "http://localhost:8000";

  useEffect(() => {
    if (id) {
      actualiteService.getOne(Number(id))
        .then(data => {
          // Structure standardisée : data.actualite ou data selon votre controller
          setArticle(data.actualite || data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Voulez-vous vraiment supprimer l'article "${article?.titre}" ?`)) {
      try {
        await actualiteService.delete(Number(id));
        navigate("/admin/actualite");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  if (loading) return <Loader />;
  if (!article) return <div className="p-20 text-center font-bold text-slate-400">Article introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Fiche Actualité"
        soustitre="Communication & Presse"
        lien={[{ label: "Actualités", path: "/admin/actualite" }]}
        currentPage={article.titre}
        buttonLabel="Modifier l'article"
        buttonPath={`/admin/actualite/modifier/${article.id}`}
        icon={Edit}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-(--primary-color) transition-colors uppercase tracking-widest cursor-pointer"
      >
        <ArrowLeft size={16} /> Retour à la liste
      </button>

      {/* HERO SECTION - Style Bange Bank */}
      <div 
        className="rounded-2xl p-12 text-white relative overflow-hidden shadow-2xl shadow-green-900/10"
        style={{
          background: `linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color1) 100%)`
        }}
      >
        {/* Glow Effects */}
        <div 
          className="absolute w-96 h-96 blur-[120px] -top-25 -right-25 opacity-40"
          style={{ backgroundColor: 'var(--secondary-color3)' }}
        />

        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
              <Newspaper size={14} className="text-white" />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>
                PUBLICATION OFFICIELLE
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight italic uppercase leading-tight" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {article.titre}
              </h1>
              <div className="flex items-center gap-4 text-white/80 font-bold uppercase text-xs italic">
                <div className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    <span>Publié le {article.date_actu}</span>
                </div>
              </div>
            </div>

            <div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: article.status.toLowerCase() === 'actif' ? 'rgba(255,255,255,0.2)' : '#fee2e230',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <div className={`w-2 h-2 rounded-full ${article.status.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              STATUT {article.status}
            </div>
          </div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative group">
                <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" />
                <img 
                    src={article.image.startsWith('http') ? article.image : `${BaseURL}${article.image}`}
                    className="w-full max-w-md relative z-10 rounded-2xl border-4 border-white/20 drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform group-hover:scale-105 transition-transform duration-700"
                    alt={article.titre}
                />
            </div>
          </motion.div>
        </div>
      </div>

      {/* INFO GRID */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* CHARACTERISTICS BOX (Identification) */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Tag size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Indexation</h3>
          </div>

          <div className="space-y-1">
            <DataRow label="Référence ID" value={`#NEWS-${article.id}`} />
            <DataRow label="Date Publication" value={article.date_actu} />
            <DataRow label="Canal" value="Site Web Officiel" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <FileText size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>
              Corps de l'article
            </h3>
          </div>

          <div 
            className="text-sm text-slate-600 leading-relaxed border-l-2 border-slate-100 pl-4 prose prose-slate max-w-none wrap-break-word italic"
            style={{ wordBreak: 'break-word' }} 
            dangerouslySetInnerHTML={{ __html: article.description || "Aucun contenu disponible." }}
          />
        </div>

        {/* SYSTEM DATA & ACTIONS */}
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
                        <span className="text-[9px] uppercase font-bold text-slate-400">Visibilité Publique</span>
                        <span className={`text-sm font-bold uppercase ${article.status === 'actif' ? 'text-(--primary-color)' : 'text-red-500'}`}>
                            {article.status === 'actif' ? "En Ligne" : "Hors Ligne / Brouillon"}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                    <Info size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Dernière modification</span>
                        <span className="text-sm font-semibold text-slate-700 italic">
                             {article.create_at ? new Date(article.create_at).toLocaleDateString('fr-FR') : "Donnée système"}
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
            Supprimer l'article
          </button>
        </div>

      </div>
    </div>
  );
}
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2, Monitor, Layout, 
  ChevronRight, Calendar, Activity, Image as ImageIcon, FileText
} from 'lucide-react';

import AdminPageHeader from '../../components/PageHeader';
import { bannerService } from '../../../api/banner';
import { type HeroSlide } from '../../../../src/data/users/herodata';
import Loader from '../../../views/components/partials/Loader';

// --- UI COMPONENTS RÉUTILISABLES (Standardisés) ---

const DataRow = ({ label, value }: { label: string, value: string | number }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 group transition-colors hover:bg-slate-50/50 px-2 -mx-2 rounded-lg">
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{label}</span>
      <span className="text-sm font-bold text-slate-700" style={{ fontFamily: 'var(--font-bange-main)' }}>{value}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
  </div>
);

export default function DetailBanner() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [banner, setBanner] = useState<HeroSlide | null>(null);
  const [loading, setLoading] = useState(true);
  const BaseURL = "http://localhost:8000";

  useEffect(() => {
    if (id) {
      bannerService.getOne(id)
        .then(data => {
          // Structure standardisée : data.banner ou data selon le controller
          setBanner(data.banner || data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Voulez-vous vraiment supprimer la bannière "${banner?.titre}" ?`)) {
      try {
        await bannerService.delete(Number(id));
        navigate("/admin/bannieres");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  if (loading) return <Loader />;
  if (!banner) return <div className="p-20 text-center font-bold text-slate-400">Bannière introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Fiche Bannière"
        soustitre="Configuration des visuels écrans"
        lien={[{ label: "Bannières", path: "/admin/bannieres" }]}
        currentPage={banner.titre}
        buttonLabel="Modifier le visuel"
        buttonPath={`/admin/banniere/modifier/${banner.id}`}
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
              <Monitor size={14} className="text-white" />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>
                Destination : {banner.page}
              </span>
            </div>

            <div className="space-y-3">
               <span className="text-[#b9cf26] text-[10px] font-black uppercase tracking-[0.3em] italic">
                 {banner.soustitre}
               </span>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight italic uppercase leading-tight" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {banner.titre}
              </h1>
            </div>

            <div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: banner.status.toLowerCase() === 'actif' ? 'rgba(255,255,255,0.2)' : '#fee2e230',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <div className={`w-2 h-2 rounded-full ${banner.status.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              AFFICHAGE {banner.status}
            </div>
          </div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative group w-full">
                <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" />
                <div className="relative z-10 overflow-hidden rounded-xl border-4 border-white/20 shadow-2xl shadow-black/20">
                    <img 
                        src={banner.image.startsWith('http') ? banner.image : `${BaseURL}${banner.image}`}
                        className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
                        alt={banner.titre}
                    />
                </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* INFO GRID (3 COLONNES) */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* CLASSIFICATION BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Layout size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Indexation</h3>
          </div>

          <div className="space-y-1">
            <DataRow label="ID Bannière" value={`#BAN-${banner.id}`} />
            <DataRow label="Page Assignée" value={banner.page} />
            <DataRow label="Ordre de passage" value={banner.ordre || 1} />
          </div>
        </div>

        {/* CONTENT BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <FileText size={20} style={{ color: 'var(--primary-color)' }} />
             </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Détails Visuels</h3>
          </div>

          <div className="space-y-4">
            <div>
               <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Slogan (Sous-titre)</span>
               <p className="text-sm font-bold text-[#2A8A42] italic mt-1">{banner.soustitre}</p>
            </div>
            <div>
               <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Message descriptif</span>
               <p className="text-sm text-slate-600 mt-1 leading-relaxed border-l-2 border-slate-100 pl-4">
                 {banner.description}
               </p>
            </div>
          </div>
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
                    <Calendar size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Dernière modification</span>
                        <span className="text-sm font-semibold text-slate-700 italic">
                             {banner.updated_at ? new Date(banner.updated_at).toLocaleDateString('fr-FR') : "N/A"}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                    <ImageIcon size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Type de bannière</span>
                        <span className="text-sm font-semibold text-slate-700 uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                            {banner.type}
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
            Supprimer la bannière
          </button>
        </div>

      </div>
    </div>
  );
}
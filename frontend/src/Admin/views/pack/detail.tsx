import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2, Package, Users, Info, 
  ChevronRight, Calendar, Activity, CheckCircle2, Briefcase
} from 'lucide-react';

import AdminPageHeader from '../../components/PageHeader';
import { packService } from '../../../api/pack';
import { type Pack } from '../../../data/users/produit/packagesData';
import Loader from '../../../views/components/partials/Loader';


const DataRow = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 group transition-colors hover:bg-slate-50/50 px-2 -mx-2 rounded-lg">
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{label}</span>
      <span className="text-sm font-bold text-slate-700" style={{ fontFamily: 'var(--font-bange-main)' }}>{value}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
  </div>
);

const IncludedProduct = ({ name, type }: { name: string, type: string }) => (
  <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/30">
    <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0">
      <CheckCircle2 size={16} style={{ color: 'var(--primary-color)' }} />
    </div>
    <div className="flex flex-col">
      <span className="text-xs font-bold text-slate-700 uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>{name}</span>
      <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{type}</span>
    </div>
  </div>
);

export default function DetailPack() {
  const { id } = useParams();
  const navigate = useNavigate();
  // Typage strict de l'état avec l'interface Pack
  const [pack, setPack] = useState<Pack | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      packService.getOne(Number(id))
        .then(data => {
          // On suit la structure de retour API
          setPack(data.pack || data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Supprimer définitivement le package "${pack?.nom}" ?`)) {
      try {
        await packService.delete(Number(id));
        navigate("/admin/packs");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  if (loading) return <Loader />;
  if (!pack) return <div className="p-20 text-center font-bold text-slate-400">Package introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Gestion Offres"
        soustitre="Détails Package"
        lien={[{ label: "Packages", path: "/admin/packs" }]}
        currentPage={pack.nom}
        buttonLabel="Modifier le pack"
        buttonPath={`/admin/pack/modifier/${pack.id}`}
        icon={Edit}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-(--primary-color) transition-colors uppercase tracking-widest cursor-pointer"
      >
        <ArrowLeft size={16} /> Retour à la liste
      </button>

      {/* HERO SECTION - Style Harmonisé */}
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
              <Briefcase size={14} className="text-white" />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {pack.type_client}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-black tracking-tight italic uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {pack.nom}
              </h1>
              <p className="text-white/80 max-w-md text-lg leading-relaxed font-medium italic">
                "{pack.description}"
              </p>
            </div>

            <div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: pack.status.toLowerCase() === 'actif' ? 'rgba(255,255,255,0.2)' : '#fee2e230',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <div className={`w-2 h-2 rounded-full ${pack.status.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              Statut {pack.status}
            </div>
          </div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex justify-center"
          >
            <div className="relative group">
                <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full" />
                <Package size={200} className="text-white/20 relative z-10 transform group-hover:scale-110 transition-transform duration-700" strokeWidth={1} />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* COLONNE 1 : CIBLE */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Users size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Cible & Profil</h3>
          </div>

          <div className="space-y-1">
            <DataRow label="ID Package" value={`#${pack.id}`} />
            <DataRow label="Clientèle" value={pack.type_client} />
            <DataRow label="Profil Cible" value={pack.profil} />
          </div>
        </div>

        {/* COLONNE 2 : SERVICES (TABLE PIVOT) */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <CheckCircle2 size={20} style={{ color: 'var(--primary-color)' }} />
             </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Services Inclus</h3>
          </div>

          <div className="grid gap-3">
            {pack.produits && pack.produits.length > 0 ? (
                pack.produits.map((prod) => (
                    <IncludedProduct key={prod.id} name={prod.nom} type={prod.type} />
                ))
            ) : (
                <p className="text-sm text-slate-400 italic p-4 text-center">Aucun service lié à ce pack.</p>
            )}
          </div>
        </div>

        {/* COLONNE 3 : SYSTÈME */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Activity size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Données Système</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-4">
                <div className="flex items-center gap-3 text-slate-500">
                    <Calendar size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Dernière mise à jour</span>
                        <span className="text-sm font-semibold text-slate-700"> 
                          {pack.created_at ? new Date(pack.created_at).toLocaleDateString('fr-FR') : 'Donnée système'}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                    <Info size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Conditions</span>
                        <span className="text-xs font-medium text-slate-600 line-clamp-2">
                            {pack.conditions || "Aucune condition particulière."}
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
            Supprimer le package
          </button>
        </div>
      </div>
    </div>
  );
}
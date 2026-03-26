import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2, Package, Tag, Info, 
  ChevronRight, Calendar, Activity, LayoutGrid 
} from 'lucide-react';

import AdminPageHeader from '../../components/PageHeader';
import { produitService } from '../../../api/produit';
import { type Produit } from '../../../data/users/produit/packagesData';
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

export default function DetailProduit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produit, setProduit] = useState<Produit | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      produitService.getOne(Number(id))
        .then(data => {
          setProduit(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Voulez-vous vraiment retirer "${produit?.nom}" du catalogue ?`)) {
      try {
        await produitService.delete(Number(id));
        navigate("/admin/produits");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  if (loading) return <Loader />;
  if (!produit) return <div className="p-20 text-center font-bold text-slate-400">Produit introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Fiche Catalogue"
        soustitre="Produit & Service"
        lien={[{ label: "Catalogue", path: "/admin/produits" }]}
        currentPage={produit.nom}
        buttonLabel="Modifier le produit"
        buttonPath={`/admin/produits/modifier/${produit.id}`}
        icon={Edit}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-(--primary-color) transition-colors uppercase tracking-widest cursor-pointer"
      >
        <ArrowLeft size={16} /> Retour au catalogue
      </button>

      {/* HERO SECTION - Style Bange Bank */}
      <div 
        className="rounded-2xl p-12 text-white relative overflow-hidden shadow-2xl shadow-green-900/10"
        style={{
          background: `linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color1) 100%)`
        }}
      >
        {/* Glow Effect */}
        <div 
          className="absolute w-96 h-96 blur-[120px] -top-25 -right-25 opacity-40"
          style={{ backgroundColor: 'var(--secondary-color3)' }}
        />

        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
              <Tag size={14} className="text-white" />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {produit.type}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-black tracking-tight italic uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {produit.nom}
              </h1>
              <p className="text-white/80 max-w-md text-lg leading-relaxed font-medium italic">
                {produit.description || "Aucune description commerciale définie pour ce service."}
              </p>
            </div>

            <div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: produit.status.toLowerCase() === 'actif' ? 'rgba(255,255,255,0.2)' : '#fee2e230',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <div className={`w-2 h-2 rounded-full ${produit.status.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              STATUT {produit.status}
            </div>
          </div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex justify-center"
          >
            <div className="relative group">
                <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full" />
                <LayoutGrid size={200} className="text-white/20 relative z-10 transform group-hover:scale-110 transition-transform duration-700" strokeWidth={1} />
            </div>
          </motion.div>
        </div>
      </div>

      {/* INFO GRID */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* CLASSIFICATION BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Package size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Identification</h3>
          </div>

          <div className="space-y-1">
            <DataRow label="ID Produit" value={`#${produit.id}`} />
            <DataRow label="Type de service" value={produit.type} />
          </div>
        </div>

        {/* DESCRIPTION BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Info size={20} style={{ color: 'var(--primary-color)' }} />
             </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Détails</h3>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed italic border-l-2 border-slate-100 pl-4">
            {produit.description || "Le descriptif complet n'a pas encore été renseigné pour ce produit."}
          </p>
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
                        <span className="text-[9px] uppercase font-bold text-slate-400">Dernière mise à jour</span>
                        <span className="text-sm font-semibold text-slate-700"> {new Date(produit.created_at).toLocaleDateString('fr-FR')}</span>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                    <LayoutGrid size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Catégorie</span>
                        <span className="text-sm font-semibold text-slate-700 uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                            {produit.type}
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
            Supprimer du catalogue
          </button>
        </div>

      </div>
    </div>
  );
}
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2, CreditCard, ShieldCheck, 
  ListChecks, ChevronRight, Calendar, Activity, Zap 
} from 'lucide-react';

import AdminPageHeader from '../../components/PageHeader';
import { carteService } from '../../../api/carte';
import { type Carte } from '../../../data/users/produit/cardsData';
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

const PrivilegeItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-4 p-3 rounded-lg border border-transparent hover:border-slate-100 hover:bg-slate-50/50 transition-all group">
    <div className="mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-emerald-50 group-hover:bg-emerald-100 transition-colors">
      <ShieldCheck size={14} className="text-(--primary-color)" />
    </div>
    <span className="text-sm font-medium text-slate-600 leading-snug italic">{children}</span>
  </li>
);

export default function DetailCarte() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [carte, setCarte] = useState<Carte | null>(null);
  const [loading, setLoading] = useState(true);
  const BaseURL = "http://localhost:8000";

  useEffect(() => {
    if (id) {
      carteService.getOne(Number(id))
        .then(data => {
          // Ajustement selon la structure de ton retour API
          setCarte(data.carte || data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Voulez-vous vraiment retirer la carte "${carte?.nom}" du catalogue ?`)) {
      try {
        await carteService.delete(Number(id));
        navigate("/admin/cartes");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  if (loading) return <Loader />;
  if (!carte) return <div className="p-20 text-center font-bold text-slate-400">Carte introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Fiche Technique"
        soustitre="Monétique & Moyens de paiement"
        lien={[{ label: "Cartes", path: "/admin/cartes" }]}
        currentPage={carte.nom}
        buttonLabel="Modifier la carte"
        buttonPath={`/admin/carte/modifier/${carte.id}`}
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
              <CreditCard size={14} className="text-white" />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {carte.type_carte}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-black tracking-tight italic uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {carte.nom}
              </h1>
              <p className="text-white/80 max-w-md text-lg leading-relaxed font-medium italic">
                {carte.description || "Solution de paiement haut de gamme adaptée à vos besoins quotidiens."}
              </p>
            </div>

            <div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: carte.status.toLowerCase() === 'actif' ? 'rgba(255,255,255,0.2)' : '#fee2e230',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <div className={`w-2 h-2 rounded-full ${carte.status.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              STATUT {carte.status}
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
                    src={carte.image.startsWith('http') ? carte.image : `${BaseURL}${carte.image}`}
                    className="w-full max-w-md relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform group-hover:scale-105 transition-transform duration-700"
                    alt={carte.nom}
                />
            </div>
          </motion.div>
        </div>
      </div>

      {/* INFO GRID */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* CHARACTERISTICS BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <ListChecks size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Caractéristiques</h3>
          </div>

          <div className="space-y-1">
            <DataRow label="ID Produit" value={`#${carte.id}`} />
            <DataRow label="Réseau" value={carte.type_carte} />
            {carte.liste_details?.map((d, i) => (
              <DataRow key={i} label={d.libelle} value={d.valeur} />
            ))}
          </div>
        </div>

        {/* PRIVILEGES BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Zap size={20} style={{ color: 'var(--primary-color)' }} />
             </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Avantages & Privilèges</h3>
          </div>

          <ul className="space-y-2">
            {carte.privileges && carte.privileges.length > 0 ? (
                carte.privileges.map((p, i) => (
                    <PrivilegeItem key={i}>{p.libelle}</PrivilegeItem>
                ))
            ) : (
                <p className="text-sm text-slate-400 italic">Aucun privilège spécifique renseigné.</p>
            )}
          </ul>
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
                        <span className="text-[9px] uppercase font-bold text-slate-400">Date de Modification</span>
                        <span className="text-sm font-semibold text-slate-700"> 
                            {carte.created_at ? new Date(carte.created_at).toLocaleDateString('fr-FR') : "N/A"}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                    <CreditCard size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Type de support</span>
                        <span className="text-sm font-semibold text-slate-700 uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                            PHYSIQUE & VIRTUELLE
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
            Supprimer la carte
          </button>
        </div>

      </div>
    </div>
  );
}
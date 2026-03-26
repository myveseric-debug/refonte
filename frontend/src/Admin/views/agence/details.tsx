import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2, MapPin, Phone, 
  ChevronRight, Calendar, Activity, Navigation, Building2, Globe, Info
} from 'lucide-react';

import AdminPageHeader from '../../components/PageHeader';
import { agenceService } from '../../../api/agence';
import { type Agence } from '../../../data/users/about/agenciesData';
import Loader from '../../../views/components/partials/Loader';

// --- UI COMPONENTS RÉUTILISABLES ---

const DataRow = ({ label, value }: { label: string, value: string | number }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 group transition-colors hover:bg-slate-50/50 px-2 -mx-2 rounded-lg">
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{label}</span>
      <span className="text-sm font-bold text-slate-700" style={{ fontFamily: 'var(--font-bange-main)' }}>{value}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
  </div>
);

export default function DetailAgence() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [agence, setAgence] = useState<Agence | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      agenceService.getOne(Number(id))
        .then(data => {
          // On suit la structure standardisée : data.agence ou data
          setAgence(data.agence || data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Voulez-vous vraiment supprimer l'agence/GAB "${agence?.nom}" ?`)) {
      try {
        await agenceService.delete(Number(id));
        navigate("/admin/agences");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type?.toLowerCase()) {
      case 'agence': return "Agence Bancaire";
      case 'gab': return "Guichet Automatique (GAB)";
      case 'cash-deposit': return "Borne Cash Deposit";
      default: return type;
    }
  };

  if (loading) return <Loader />;
  if (!agence) return <div className="p-20 text-center font-bold text-slate-400">Point de service introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Fiche Réseau"
        soustitre="Agences & Points de contact"
        lien={[{ label: "Réseau", path: "/admin/agences" }]}
        currentPage={agence.nom}
        buttonLabel="Modifier le point"
        buttonPath={`/admin/agence/modifier/${agence.id}`}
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
              <Building2 size={14} className="text-white" />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {getTypeLabel(agence.type)}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-black tracking-tight italic uppercase leading-none" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {agence.nom}
              </h1>
              <div className="flex items-center gap-4 text-white/80 font-bold uppercase text-xs italic">
                <div className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    <span>{agence.ville}, {agence.region}</span>
                </div>
              </div>
            </div>

            <div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: agence.status?.toLowerCase() === 'actif' ? 'rgba(255,255,255,0.2)' : '#fee2e230',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <div className={`w-2 h-2 rounded-full ${agence.status?.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              Opérationnel : {agence.status || 'Actif'}
            </div>
          </div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex justify-center"
          >
            <div className="relative group">
                <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" />
                <Navigation size={200} className="text-white/20 relative z-10 transform group-hover:rotate-12 transition-transform duration-700" strokeWidth={1} />
            </div>
          </motion.div>
        </div>
      </div>

      {/* INFO GRID */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* CONTACTS BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Phone size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Contacts Directs</h3>
          </div>

          <div className="space-y-1">
            <DataRow label="Téléphone" value={agence.telephone} />
            <DataRow label="Email" value={agence.email} />
            <DataRow label="Boîte Postale" value={agence.boitePostale|| "N/A"} />
          </div>
        </div>

        {/* LOCALISATION BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Globe size={20} style={{ color: 'var(--primary-color)' }} />
             </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Géolocalisation</h3>
          </div>

          <div className="space-y-4">
             <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Adresse Physique</span>
                <p className="text-sm text-slate-600 leading-relaxed font-medium italic border-l-2 border-slate-100 pl-4">
                    {agence.adresse}
                </p>
             </div>
             
             <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Latitude</span>
                    <span className="text-xs font-black text-slate-700">{agence.lat}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Longitude</span>
                    <span className="text-xs font-black text-slate-700">{agence.lng}</span>
                </div>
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
                        <span className="text-[9px] uppercase font-bold text-slate-400">Date d'intégration</span>
                        <span className="text-sm font-semibold text-slate-700 italic">
                            {(agence as Agence).created_at ? new Date((agence as Agence).created_at).toLocaleDateString('fr-FR') : "Donnée système"}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                    <Info size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Identifiant</span>
                        <span className="text-sm font-semibold text-slate-700 uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                            #AG-{agence.id}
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
            Retirer du réseau
          </button>
        </div>

      </div>
    </div>
  );
}
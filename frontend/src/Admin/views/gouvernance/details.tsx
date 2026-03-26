import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2,  Shield, 
  ChevronRight, Calendar, Activity, Award, Info
} from 'lucide-react';

import AdminPageHeader from '../../components/PageHeader';
import { gouvernanceService } from '../../../api/gouvernance';
import { type Member } from '../../../data/users/about/governanceData';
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

export default function DetailGouvernance() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const BaseURL = "http://localhost:8000";

  useEffect(() => {
    if (id) {
      gouvernanceService.getOne(Number(id))
        .then(data => {
          setMember(data.gouvernance || data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Voulez-vous vraiment retirer "${member?.nom}" de la gouvernance ?`)) {
      try {
        await gouvernanceService.delete(Number(id));
        navigate("/admin/gouvernance");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat?.toLowerCase()) {
      case 'conseil': return "Conseil d'Administration";
      case 'direction': return "Direction Générale";
      case 'services': return "Directions & Services";
      default: return cat;
    }
  };

  if (loading) return <Loader />;
  if (!member) return <div className="p-20 text-center font-bold text-slate-400">Membre introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Fiche Profil"
        soustitre="Organigramme & Gouvernance"
        lien={[{ label: "Gouvernance", path: "/admin/gouvernance" }]}
        currentPage={member.nom}
        buttonLabel="Modifier le profil"
        buttonPath={`/admin/gouvernance/modifier/${member.id}`}
        icon={Edit}
      />

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-(--primary-color) transition-colors uppercase tracking-widest cursor-pointer"
      >
        <ArrowLeft size={16} /> Retour à la liste
      </button>

      {/* HERO SECTION - Portrait du Dirigeant Style Bange Bank */}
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
              <Award size={14} className="text-white" />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>
                Rang Hiérarchique : {member.hierarchy}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-black tracking-tight italic uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {member.nom}
              </h1>
              <p className="text-white/80 max-w-md text-lg leading-relaxed font-medium italic">
                "{member.role}"
              </p>
            </div>

            <div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: member.status.toLowerCase() === 'actif' ? 'rgba(255,255,255,0.2)' : '#fee2e230',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <div className={`w-2 h-2 rounded-full ${member.status.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              MEMBRE {member.status}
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
                    src={member.image.startsWith('http') ? member.image : `${BaseURL}${member.image}`}
                    className="w-64 h-64 object-cover relative z-10 rounded-2xl border-4 border-white/30 drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform group-hover:scale-105 transition-transform duration-700"
                    alt={member.nom}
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
                <Shield size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Organisation</h3>
          </div>

          <div className="space-y-1">
            <DataRow label="ID Système" value={`#GOV-${member.id}`} />
            <DataRow label="Organe" value={getCategoryLabel(member.categorie)} />
          </div>
        </div>

        {/* ROLE / CONTENT BOX */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
           <div className="space-y-1">
            <DataRow label="Fonction" value={`${member.role}`} />
            <DataRow label="Statut" value={`${member.status}`} />
            <DataRow label="Priorité" value={`Niveau ${member.hierarchy}`} />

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
                            {member.created_at ? new Date(member.created_at).toLocaleDateString('fr-FR') : "Donnée système"}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                    <Info size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Type de profil</span>
                        <span className="text-sm font-semibold text-slate-700 uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                            DIRIGEANT {member.categorie}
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
            Supprimer le profil
          </button>
        </div>
      </div>
    </div>
  );
}
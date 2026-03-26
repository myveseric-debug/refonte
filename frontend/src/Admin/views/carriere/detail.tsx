import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Edit, Trash2, Briefcase, Building2, MapPin, 
  ChevronRight, Calendar, Activity, Clock, FileText, Info 
} from 'lucide-react';

import AdminPageHeader from '../../components/PageHeader';
import { carriereService } from '../../../api/carriere';
import { type JobOffer } from '../../../data/users/about/careersData';
import Loader from '../../../views/components/partials/Loader';

// --- UI COMPONENTS RÉUTILISABLES (Identiques au modèle Carte) ---

const DataRow = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 group transition-colors hover:bg-slate-50/50 px-2 -mx-2 rounded-lg">
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{label}</span>
      <span className="text-sm font-bold text-slate-700" style={{ fontFamily: 'var(--font-bange-main)' }}>{value}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
  </div>
);

export default function AdminDetailCarriere() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<JobOffer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      carriereService.getOne(Number(id))
        .then(data => {
          // Ajustement selon la structure de ton retour API (data.carriere ou data)
          setJob(data.carriere || data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Voulez-vous vraiment supprimer l'offre "${job?.titre}" ?`)) {
      try {
        await carriereService.delete(Number(id));
        navigate("/admin/carriere");
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Une erreur est survenue lors de la suppression.");
      }
    }
  };

  if (loading) return <Loader />;
  if (!job) return <div className="p-20 text-center font-bold text-slate-400">Offre d'emploi introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      
      {/* HEADER */}
      <AdminPageHeader 
        titre="Détails de l'offre"
        soustitre="Recrutement Bange"
        lien={[{ label: "Carrières", path: "/admin/carriere" }]}
        currentPage={job.titre}
        buttonLabel="Modifier l'offre"
        buttonPath={`/admin/carriere/modifier/${job.id}`}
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
              <Briefcase size={14} className="text-white" />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {job.type}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-black tracking-tight italic uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>
                {job.titre}
              </h1>
              <div className="flex items-center gap-4 text-white/80 font-bold uppercase text-sm italic">
                <div className="flex items-center gap-1.5">
                    <Building2 size={16} /> {job.departement}
                </div>
                <div className="flex items-center gap-1.5">
                    <MapPin size={16} /> {job.adresse}
                </div>
              </div>
            </div>

            <div 
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: job.status.toLowerCase() === 'actif' ? 'rgba(255,255,255,0.2)' : '#fee2e230',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <div className={`w-2 h-2 rounded-full ${job.status.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              STATUT {job.status}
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
                <Briefcase size={200} className="text-white/10 relative z-10 transform group-hover:scale-105 transition-transform duration-700" strokeWidth={1} />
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
                <Info size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Informations</h3>
          </div>

          <div className="space-y-1">
            <DataRow label="ID Offre" value={`#JOB-${job.id}`} />
            <DataRow label="Département" value={job.departement} />
            <DataRow label="Contrat" value={job.type} />
            <DataRow label="Lieu" value={job.adresse} />
          </div>
        </div>

        {/* DESCRIPTION BOX (Interprétation HTML) */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <FileText size={20} style={{ color: 'var(--primary-color)' }} />
             </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Missions & Profil</h3>
          </div>

          <div 
            className="text-sm text-slate-600 leading-relaxed border-l-2 border-slate-100 pl-4 prose prose-slate max-w-none italic"
            dangerouslySetInnerHTML={{ __html: job.description || "Aucun descriptif fourni." }}
          />
        </div>

        {/* SYSTEM DATA & ACTIONS */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}>
                <Activity size={20} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>État & Délais</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-4">
                <div className="flex items-center gap-3 text-slate-500">
                    <Clock size={16} className="text-red-500" />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Date Limite</span>
                        <span className="text-sm font-bold text-red-600"> 
                            {job.date_limite ? new Date(job.date_limite).toLocaleDateString('fr-FR') : "N/A"}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                    <Calendar size={16} />
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Publication</span>
                        <span className="text-sm font-semibold text-slate-700"> 
                            {job.created_at ? new Date(job.created_at).toLocaleDateString('fr-FR') : "Donnée système"}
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
            Supprimer l'offre
          </button>
        </div>

      </div>
    </div>
  );
}
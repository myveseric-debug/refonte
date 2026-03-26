import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {ArrowLeft, Edit, Trash2, Layers, Tag, Info, ChevronRight,  Activity, FolderTree} from 'lucide-react';
import Loader from '../../../../views/components/partials/Loader';
import AdminPageHeader from '../../../components/PageHeader';
import { categoriePartenaireService } from '../../../../api/Categoriepartenaire';
import {type CategoriePartenaire } from '../../../../data/users/service/transfersData';

const DataRow = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 group transition-colors hover:bg-slate-50/50 px-2 -mx-2 rounded-lg">
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">{label}</span>
      <span className="text-sm font-bold text-slate-700" style={{ fontFamily: 'var(--font-bange-main)' }}>{value}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
  </div>
);

export default function DetailCategoriePartenaire() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categorie, setCategorie] = useState<CategoriePartenaire | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      categoriePartenaireService.getOne(Number(id))
        .then(data => {
          setCategorie(data.categorie || data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Voulez-vous vraiment supprimer la catégorie "${categorie?.intitule}" ?`)) {
      try {
        await categoriePartenaireService.delete(Number(id));
        navigate("/admin/categorie_partenaire");
      } catch (error) {
        console.error("Erreur:", error);
      }
    }
  };

  if (loading) return <Loader />;
  if (!categorie) return <div className="p-20 text-center font-bold text-slate-400 uppercase tracking-widest">Catégorie introuvable</div>;

  return (
    <div className="max-w-350 mx-auto space-y-8 pb-20 px-4">
      <AdminPageHeader 
        titre="Fiche Catégorie"
        soustitre="Réseau Partenaires"
        lien={[{ label: "Catégories", path: "/admin/categorie_partenaire" }]}
        currentPage={categorie.intitule}
        buttonLabel="Modifier la catégorie"
        buttonPath={`/admin/categorie_partenaire/modifier/${categorie.id}`}
        icon={Edit}
      />

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-(--primary-color) uppercase tracking-widest cursor-pointer">
        <ArrowLeft size={16} /> Retour à la liste
      </button>

      <div className="rounded-2xl p-12 text-white relative overflow-hidden shadow-2xl shadow-green-900/10"
        style={{ background: `linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color1) 100%)` }}>
        <div className="absolute w-96 h-96 blur-[120px] -top-25 -right-25 opacity-40" style={{ backgroundColor: 'var(--secondary-color3)' }} />
        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
              <Layers size={14} />
              <span className="text-[10px] uppercase font-black tracking-[0.2em]" style={{ fontFamily: 'var(--font-bange-main)' }}>CLASSIFICATION</span>
            </div>
            <h1 className="text-5xl font-black italic uppercase" style={{ fontFamily: 'var(--font-bange-main)' }}>{categorie.intitule}</h1>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase bg-white/20 border border-white/30">
              <div className={`w-2 h-2 rounded-full ${categorie.status.toLowerCase() === 'actif' ? 'bg-white animate-pulse' : 'bg-red-500'}`} />
              Statut {categorie.status}
            </div>
          </div>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex justify-center">
            <FolderTree size={200} className="text-white/20" strokeWidth={1} />
          </motion.div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}><Tag size={20} style={{ color: 'var(--primary-color)' }} /></div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Identification</h3>
          </div>
          <DataRow label="ID Catégorie" value={`#CAT-${categorie.id}`} />
          <DataRow label="Intitulé" value={categorie.intitule} />
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}><Info size={20} style={{ color: 'var(--primary-color)' }} /></div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>Usage Système</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed italic border-l-2 border-slate-100 pl-4">
            Cette catégorie permet de segmenter les partenaires dans l'application Bange. Les partenaires liés hériteront de cette classification.
          </p>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0,132,37,0.1)' }}><Activity size={20} style={{ color: 'var(--primary-color)' }} /></div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest" style={{ fontFamily: 'var(--font-bange-main)' }}>État Système</h3>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
             <DataRow label="Visibilité" value={categorie.status.toUpperCase()} />
          </div>
          <button onClick={handleDelete} className="mt-6 w-full py-4 rounded-lg text-white font-bold text-xs uppercase bg-red-600 hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-200 cursor-pointer">
            <Trash2 size={16} /> Supprimer la catégorie
          </button>
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Building,  Send, Share2 } from 'lucide-react';
import { carriereService } from '../../api/carriere';
import Modal from '../components/partials/Modal';
import SpontaneousApplication from '../components/carriere/CandidatureSpontane';
import Loader from '../components/partials/Loader';
import type { JobOffer } from '../../data/users/about/careersData';

export default function DetailCarriere() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<JobOffer | null>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    carriereService.getAll().then(data => {
      const arrayData = Array.isArray(data) ? data : (data.carrieres || []);
      const found = arrayData.find((j: JobOffer) => j.id === Number(id));
      setJob(found || null);
      setTimeout(() => setLoading(false), 1);
    });
  }, [id]);

  if (loading) return <Loader />;
  if (!job) return <div className="py-40 text-center font-black uppercase">Offre introuvable</div>;

  return (
    <div className="min-h-screen bg-[#FDFDFD] pt-30 md:pt-40 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* RETOUR */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-(--secondary-color1) transition-colors mb-12 font-black text-[11px] uppercase tracking-widest cursor-pointer"
        >
          <ArrowLeft size={18} /> Retour aux offres
        </button>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* COLONNE GAUCHE : DÉTAILS DU POSTE */}
          <main className="lg:col-span-8 space-y-12">
            <header className="space-y-6">
              <div className="inline-flex bg-green-50 text-(--secondary-color1) px-4 py-1.5 rounded-full text-[12px] font-black uppercase tracking-[0.2em]">
                {job.type}
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-none tracking-tighter uppercase">
                {job.titre}
              </h1>
              
              <div className="flex flex-wrap gap-6 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-gray-500 font-bold text-xs uppercase">
                  <Building size={16} className="text-(--secondary-color1)" /> {job.departement}
                </div>
                <div className="flex items-center gap-2 text-gray-500 font-bold text-xs uppercase">
                  <MapPin size={16} className="text-(--secondary-color1)" /> {job.adresse}
                </div>
                <div className="flex items-center gap-2 text-gray-400 font-bold text-xs uppercase">
                  <Calendar size={16} /> Publiée le {new Date(job.created_at).toLocaleDateString('fr-FR')}
                </div>
              </div>
            </header>

            {/* CORPS DE L'OFFRE  */}
            <article 
              className="prose prose-lg max-w-none 
              prose-headings:text-gray-900 prose-headings:font-black
              prose-p:text-gray-600 prose-p:leading-relaxed
              prose-strong:text-gray-900 prose-ul:list-disc prose-li:text-gray-600"
              dangerouslySetInnerHTML={{ __html: job.description }} 
            />

            {/* BOUTON POSTULER */}
            <div className="pt-10 border-t border-gray-100">
               <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full md:w-auto bg-(--secondary-color1) text-white px-12 py-5 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] shadow-2xl shadow-green-900/20 hover:bg-[#237035] transition-all cursor-pointer flex items-center justify-center gap-3"
               >
                 Postuler à cette offre <Send size={18} />
               </button>
            </div>
          </main>

          {/* COLONNE DROITE :*/}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm sticky top-32">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-6 border-b border-gray-50 pb-4">
                Résumé de l'offre
              </h3>
              <ul className="space-y-6">
                <li className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-gray-400 uppercase">Contrat</span>
                  <span className="text-sm font-bold text-gray-800">{job.type}</span>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-gray-400 uppercase">Lieu</span>
                  <span className="text-sm font-bold text-gray-800">{job.adresse}</span>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-red-400 uppercase ">Date limite</span>
                  <span className="text-sm font-bold text-gray-800 uppercase ">{new Date(job.date_limite).toLocaleDateString('fr-FR')}</span>
                </li>
              </ul>

              <div className="mt-10 space-y-4">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full bg-(--secondary-color1) text-white py-4 rounded-xl font-bold text-[11px] uppercase tracking-widest shadow-lg shadow-green-900/10 hover:bg-[#1e632f] transition-all cursor-pointer"
                >
                  Postuler maintenant
                </button>
                <button className="w-full bg-gray-50 text-gray-400 py-4 rounded-xl font-bold text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gray-100 transition-all cursor-pointer">
                  <Share2 size={14} /> Partager l'offre
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* MODALE POUR POSTULER */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        maxWidth="max-w-2xl"
      >
        <div className="p-4">
           <SpontaneousApplication  />
        </div>
      </Modal>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, MapPin, Calendar, ArrowRight, UserPlus, GraduationCap, TrendingUp, SearchX, Sparkles,} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageHero from '../components/partials/PageHero';
import Modal from '../components/partials/Modal'; 
import InternshipShowcase from '../components/carriere/stage';
import SpontaneousApplication from '../components/carriere/CandidatureSpontane';
import Loader from '../components/partials/Loader';
import { carriereService } from '../../api/carriere';
import { bannerService } from '../../api/banner';
import { type HeroSlide } from '../../data/users/herodata';
import type { JobOffer } from '../../data/users/about/careersData';

export default function CareersPage() {
  const navigate = useNavigate();
  const API_URL = "http://localhost:8000";
  
  const [filter, setFilter] = useState("Tous");
  const [jobs, setJobs] = useState<JobOffer[]>([]);
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const types = ["Tous", "CDI", "CDD", "Stage"];

  // --- 1. CHARGEMENT DES DONNÉES (BANNIÈRES + JOBS) ---
  useEffect(() => {
    Promise.all([
      bannerService.getAll(),
      carriereService.getAll()
    ])
      .then(([bannerRes, jobRes]) => {
        // Gestion des bannières
        setBanners(Array.isArray(bannerRes) ? bannerRes : (bannerRes.banners || []));
        
        // Gestion des jobs
        const rawJobs = Array.isArray(jobRes) ? jobRes : (jobRes.carrieres || []);
        const activeJobs = rawJobs.filter((job: JobOffer) => job.status.toLowerCase() === 'actif');
        setJobs(activeJobs);
        setTimeout(()=>setLoading(false),1);
      })
      .catch(err => {
        console.error("Erreur chargement carrières:", err);
        setLoading(false);
      });
  }, []);

  const pageData = banners.find(b => 
    b.page.toLowerCase() === 'carriere' && b.status.toLowerCase() === 'actif'
  );

  const getImageUrl = (path: string) => {
    if (!path) return ""; 
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

  const filteredJobs = jobs.filter(job => 
    filter === "Tous" || job.type.toUpperCase() === filter.toUpperCase()
  );

  if (loading) return <AnimatePresence><Loader key="loader" /></AnimatePresence>;

  return (
    <div className="w-full bg-[#FDFDFD]">
      
      {/* 1. HERO SECTION DYNAMIQUE */}
      <PageHero 
        title={pageData ? pageData.titre : "Construisez votre avenir avec BANGE."}
        subtitle={pageData ? pageData.soustitre : "REJOIGNEZ NOS TALENTS"}
        description={pageData ? pageData.description : "Donnez un élan international à votre carrière au sein d'une banque innovante et en pleine expansion au Cameroun."}
        currentPage="Carrières"
        backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/hero-careers.jpg"}
      />

      <main className="max-w-7xl mx-auto px-6 py-20">
        
        {/* --- SECTION 2 : POURQUOI NOUS REJOINDRE ? --- */}
        <div className="grid lg:grid-cols-3 gap-8 mb-28">
          {[
            { t: "Expertise Panafricaine", d: "Évoluez dans un environnement international stimulant et diversifié.", i: GraduationCap, color: "bg-blue-50 text-blue-600" },
            { t: "Innovation Constante", d: "Participez activement à la transformation digitale de la banque de demain.", i: TrendingUp, color: "bg-orange-50 text-orange-600" },
            { t: "Valeurs Humaines", d: "Une culture d'entreprise forte basée sur l'intégrité, le mérite et l'écoute.", i: UserPlus, color: "bg-green-50 text-[#2A8A42]" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-8 shadow-inner`}>
                <item.i size={28} />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3 uppercase tracking-tighter" style={{ fontFamily: 'var(--font-bange-main)' }}>{item.t}</h3>
              <p className="text-sm text-gray-500 font-medium leading-relaxed italic">{item.d}</p>
            </motion.div>
          ))}
        </div>

        {/* --- SECTION 3 : LISTE DES OFFRES --- */}
        <div className="space-y-12">
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-gray-100 pb-10">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter" style={{ fontFamily: 'var(--font-bange-main)' }}>
                Nos <span className="text-[#2A8A42]">Opportunités</span>
              </h2>
              <div className="w-20 h-1.5 bg-[#862333] rounded-full mx-auto md:mx-0" />
            </div>
            
            <div className="flex bg-gray-100/50 p-1.5 rounded-2xl border border-gray-100">
              {types.map(t => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                    filter === t ? "bg-[#2A8A42] text-white shadow-lg scale-105" : "text-gray-400 hover:text-gray-600 hover:bg-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            {filteredJobs.length > 0 ? (
              <AnimatePresence mode="popLayout">
                {filteredJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => navigate(`/carriere/detail/${job.id}`)}
                    className="group bg-white p-6 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-[#2A8A42]/30 transition-all duration-500 flex flex-col md:flex-row md:items-center justify-between gap-8 cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-[#2A8A42] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="space-y-4 flex-1">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="bg-green-50 text-[#2A8A42] text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] border border-green-100">{job.type}</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                          <Calendar size={14} className="text-gray-300" /> Limite : {new Date(job.date_limite).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      <h3 className="text-2xl font-black text-gray-900 group-hover:text-[#2A8A42] transition-colors uppercase tracking-tighter" style={{ fontFamily: 'var(--font-bange-main)' }}>{job.titre}</h3>
                      <div className="flex flex-wrap items-center gap-8 text-xs text-gray-500 font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-2"><Briefcase size={16} className="text-[#862333]" /> {job.departement}</span>
                        <span className="flex items-center gap-2"><MapPin size={16} className="text-[#862333]" /> {job.adresse}</span>
                      </div>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-gray-50 text-gray-400 group-hover:bg-[#862333] group-hover:text-white transition-all duration-500 flex items-center justify-center shadow-inner">
                      <ArrowRight size={24} />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              /* --- ÉTAT VIDE (CANDIDATURE SPONTANÉE) --- */
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative overflow-hidden bg-white rounded-[4rem] border border-dashed border-gray-200 p-16 md:p-24 text-center shadow-inner"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-green-50 rounded-full blur-[100px] opacity-40 -mt-48" />
                <div className="relative z-10 space-y-10">
                  <div className="w-28 h-28 bg-gray-50 rounded-full flex items-center justify-center mx-auto border border-gray-100 shadow-soft">
                    <SearchX size={56} className="text-gray-200" />
                  </div>
                  <div className="max-w-xl mx-auto space-y-4">
                    <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter" style={{ fontFamily: 'var(--font-bange-main)' }}>Aucune offre <span className="text-[#2A8A42]">disponible</span></h3>
                    <p className="text-gray-500 font-medium leading-relaxed italic text-lg">Nous n'avons pas d'opportunités ouvertes en ce moment pour cette catégorie, mais votre prochain défi commence peut-être ici.</p>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-4 bg-[#2A8A42] text-white px-12 py-6 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] shadow-2xl shadow-green-900/30 hover:bg-[#1e632f] hover:scale-105 transition-all cursor-pointer"
                  >
                    <Sparkles size={20} /> Envoyer une candidature spontanée
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Showcase de stage (uniquement si des offres sont présentes) */}
        {filteredJobs.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-32"
          >
             <InternshipShowcase onApplyClick={() => setIsModalOpen(true)} />
          </motion.div>
        )}
        
      </main>

      {/* MODAL DE CANDIDATURE */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="max-w-2xl">
        <div className="p-2">
           <SpontaneousApplication />
        </div>
      </Modal>

    </div>
  );
}
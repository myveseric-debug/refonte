import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Users } from 'lucide-react';
import PageHero from '../components/partials/PageHero';
import { GovernanceCard } from '../components/about/GovernanceGrid';
import { COMMITTEES, type Member } from '../../data/users/about/governanceData';
import { gouvernanceService } from '../../api/gouvernance';
import { bannerService } from '../../api/banner';
import { type HeroSlide } from '../../data/users/herodata';
import Loader from '../components/partials/Loader';

export default function GovernancePage() {
  const API_URL = "http://localhost:8000";
  const [members, setMembers] = useState<Member[]>([]);
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  // --- 1. CHARGEMENT DES DONNÉES EN PARALLÈLE ---
  useEffect(() => {
    Promise.all([
      gouvernanceService.getAll(),
      bannerService.getAll()
    ])
      .then(([membersData, bannerData]) => {
        // Traitement des membres
        const rawMembers = Array.isArray(membersData) ? membersData : (membersData.gouvernances || []);
        const activeMembers = rawMembers.filter((m: Member) => m.status.toLowerCase() === 'actif');
        setMembers(activeMembers);

        // Traitement des bannières
        const rawBanners = Array.isArray(bannerData) ? bannerData : (bannerData.banners || []);
        setBanners(rawBanners);
        setTimeout(() => setLoading(false), 1);
      })
      .catch(err => {
        console.error("Erreur chargement données gouvernance:", err);
        setLoading(false);
      });
  }, []);

  // --- 2. CONFIGURATION DE LA BANNIÈRE (HERO) ---
  const pageData = banners.find(b => 
    b.page.toLowerCase() === 'governance' || b.page.toLowerCase() === 'gouvernance'
  );

  const getImageUrl = (path: string) => {
    if (!path) return "/images/hero-gov.jpg"; // Fallback local
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

  // --- 3. LOGIQUE DE GROUPEMENT ET TRI ---
  const categoryTitles: Record<string, { main: string; sub: string }> = {
    conseil: { main: "Le Conseil", sub: "d'Administration" },
    direction: { main: "La Direction", sub: "Générale" },
    services: { main: "Les Directions", sub: "Sectorielles" },
  };

  const categoryOrder = ['conseil', 'direction', 'services'];

  const groupedByCategory = members.reduce((acc, member) => {
    const cat = member.categorie; 
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(member);
    return acc;
  }, {} as Record<string, Member[]>);

  const renderCategorySection = (category: string, categoryMembers: Member[]) => {

    // Tri par rang hiérarchique
    const sortedMembers = [...categoryMembers].sort((a, b) => a.hierarchy - b.hierarchy);

    // Groupement par niveaux pour le layout 
    const levels: Record<number, Member[]> = {};
    sortedMembers.forEach(m => {
      if (!levels[m.hierarchy]) levels[m.hierarchy] = [];
      levels[m.hierarchy].push(m);
    });

    const sortedLevels = Object.keys(levels).map(Number).sort((a, b) => a - b);
    const title = categoryTitles[category] || { main: category, sub: "" };

    return (
      <section key={category} className="mb-32">
        <div className="flex items-center gap-6 mb-16">
          <h2 className="text-3xl font-black text-gray-900 uppercase italic tracking-tighter shrink-0" style={{ fontFamily: 'var(--font-bange-main)' }}>
            {title.main} <span className="text-(--primary-color)">{title.sub}</span>
          </h2>
          <div className="h-px w-full bg-linear-to-r from-gray-200 to-transparent"></div>
        </div>

        <div className="flex flex-col gap-20">
          {sortedLevels.map((level, index) => {
            const membersAtLevel = levels[level];
            const isTopLevel = index === 0;

            return (
              <div key={level} className="w-full">
                <div className="flex flex-wrap justify-center gap-10 md:gap-16">
                  {membersAtLevel.map(member => {
                    const fullMember = {
                        ...member,
                        image: member.image.startsWith('http') ? member.image : `${API_URL}${member.image}`
                    };
                    return (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        key={member.id} 
                        className={`${isTopLevel ? "w-full max-w-85" : "w-full sm:w-[calc(50%-2rem)] lg:w-[calc(33.33%-3rem)] max-w-75"}`}
                      >
                        <GovernanceCard member={fullMember} />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  if (loading) return <Loader/>;

  return (
    <div className="w-full bg-[#FDFDFD] font-sans">
      {/* 1. HERO SECTION DYNAMIQUE */}
      <PageHero
        title={pageData ? pageData.titre : "Gouvernance BANGE"}
        subtitle={pageData ? pageData.soustitre : "UNE DIRECTION EXPÉRIMENTÉE"}
        description={pageData ? pageData.description : "Notre structure de gouvernance garantit la transparence, la sécurité et la pérennité des intérêts de nos clients."}
        currentPage="Gouvernance"
        backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/hero-gov.jpg"}
      />

      <main className="max-w-7xl mx-auto px-6 py-24">
        
        {/* 2. GRILLE DES MEMBRES */}
        {categoryOrder.map(cat => 
          groupedByCategory[cat] ? renderCategorySection(cat, groupedByCategory[cat]) : null
        )}

        {/* 3. SECTION COMITÉS SPÉCIALISÉS */}
        <section className="mt-32 bg-slate-50 rounded-[4rem] p-10 md:p-20 relative overflow-hidden border border-gray-100 shadow-inner">
           <div className="absolute top-0 right-0 w-96 h-96 bg-(--primary-color) opacity-[0.03] rounded-full blur-[100px] -mr-32 -mt-32" />

           <div className="grid lg:grid-cols-12 gap-16 items-start relative z-10">
             <div className="lg:col-span-4 space-y-8">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-(--primary-color) shadow-xl shadow-green-900/5">
                  <ShieldCheck size={40} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic" style={{ fontFamily: 'var(--font-bange-main)' }}>
                    Comités <br/> <span className="text-(--primary-color)">Spécialisés</span>
                  </h3>
                  <p className="text-gray-500 font-medium leading-relaxed italic text-lg">
                    Des organes consultatifs de haut niveau chargés d’assister le Conseil d’Administration dans le pilotage stratégique et le contrôle des risques.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-[#862333]">
                   <Award size={16} /> Standards Réglementaires COBAC
                </div>
             </div>
             
             <div className="lg:col-span-8 grid sm:grid-cols-2 gap-8">
                {COMMITTEES.map((c, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-soft hover:shadow-2xl transition-all duration-500 group"
                  >
                    <div className="flex items-center gap-4 mb-6">
                       <div className="w-1.5 h-10 bg-[#862333] rounded-full group-hover:bg-(--primary-color) transition-colors" />
                       <h4 className="font-black text-gray-900 uppercase tracking-tight text-xl italic" style={{ fontFamily: 'var(--font-bange-main)' }}>
                         {c.title}
                       </h4>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">
                      {c.desc}
                    </p>
                  </motion.div>
                ))}
             </div>
           </div>
        </section>

        {/* 4. CALL TO ACTION FINAL */}
        <section className="mt-32 text-center max-w-3xl mx-auto space-y-8">
            <Users size={48} className="mx-auto text-gray-200" />
            <h3 className="text-2xl font-black text-gray-800 uppercase italic">L'excellence au service de votre croissance</h3>
            <p className="text-gray-500 font-medium italic">Bange Bank Cameroun s'appuie sur une gouvernance solide pour accompagner durablement les acteurs économiques du pays.</p>
        </section>
      </main>
    </div>
  );
}
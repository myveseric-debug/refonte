import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import PageHero from '../components/partials/PageHero';
import AboutIdentityContent from '../components/about/AboutIdentityContent';
import AboutHistory from '../components/about/AboutHistory';
import Loader from '../components/partials/Loader';
import { bannerService } from '../../api/banner';
import { type HeroSlide } from '../../data/users/herodata';

export default function AboutIdentityPage() {
  const API_URL = "http://localhost:8000"; 
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. CHARGEMENT DE LA BANNIÈRE DEPUIS LE BACKEND
  useEffect(() => {
    bannerService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.banners || []);
        setBanners(rawData);
         setTimeout(()=>setLoading(false),1);
      })
      .catch(err => {
        console.error("Erreur chargement bannière à propos:", err);
        setLoading(false);
      });
  }, []);

  const pageData = banners.find(b => 
    (b.page.toLowerCase() === 'about' || b.page.toLowerCase() === 'apropos') && 
    b.status.toLowerCase() === 'actif'
  );

  const getImageUrl = (path: string) => {
    if (!path) return "/images/hero/about.png"; 
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

  if (loading) return <AnimatePresence><Loader key="loader" /></AnimatePresence>;

  return (
    <div className="w-full bg-[#FDFDFD]">
      <PageHero 
        title={pageData ? pageData.titre : "Qui sommes-nous ?"}
        subtitle={pageData ? pageData.soustitre : "DÉCOUVREZ L'INSTITUTION BANGE"}
        description={pageData ? pageData.description : "Une banque universelle, solide et innovante, dédiée au développement économique de la zone CEMAC et du Cameroun."}
        currentPage="À Propos"
        backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/hero/about.png"}  
      />

      {/* SECTION HISTORIQUE */}
      <AboutHistory />

      {/* SECTION IDENTITE */}
      <AboutIdentityContent />
    </div>
  );
}
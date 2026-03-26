import { useState, useEffect } from 'react';
import PageHero from '../components/partials/PageHero';
import AboutVisionValues from '../components/about/AboutVisionValues';
import Loader from '../components/partials/Loader';
import { bannerService } from '../../api/banner';
import { type HeroSlide } from '../../data/users/herodata';

export default function AboutPage() {
  const API_URL = "http://localhost:8000"; 
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bannerService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.banners || []);
        setBanners(rawData);
        setTimeout(() => setLoading(false), 1);
      })
      .catch(err => {
        console.error("Erreur chargement bannière mission:", err);
        setLoading(false);
      });
  }, []);

  const pageData = banners.find(b => 
    (b.page.toLowerCase() === 'mission' || b.page.toLowerCase() === 'missions') && 
    b.status.toLowerCase() === 'actif'
  );

  // 3. GESTION DE L'IMAGE
  const getImageUrl = (path: string) => {
    if (!path) return "/images/mission.jpg"; 
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

  if (loading) return <Loader/>;

  return (
    <div className="w-full bg-[#FDFDFD]">
      {/* SECTION HERO DYNAMIQUE */}
      <PageHero 
        title={pageData ? pageData.titre : "Missions & Valeurs"} 
        subtitle={pageData ? pageData.soustitre : "ENGAGÉS POUR L'EXCELLENCE FINANCIÈRE"}
        currentPage="Missions & Valeurs"
        description={pageData ? pageData.description : "Notre ambition est de devenir la banque de référence en zone CEMAC, en proposant des solutions innovantes, sécurisées et accessibles."}
        backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/mission.jpg"}
      />

      {/* SECTION CONTENU DES VALEURS  */}
      <AboutVisionValues />
    </div>
  );
}
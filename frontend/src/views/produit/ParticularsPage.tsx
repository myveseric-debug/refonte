import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import PageHero from '../components/partials/PageHero';
import SideSelector from '../components/partials/SideSelector';
import ProductDetailsCard from '../components/produit/ProductDetailsCard';
import { PARTICULAR_PRODUCTS } from '../../data/users/produit/particularsData';
import { bannerService } from '../../api/banner';
import { type HeroSlide } from '../../data/users/herodata';
import Loader from '../components/partials/Loader';

export default function ParticularsPage() {
  const API_URL = "http://localhost:8000"; 
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. CHARGEMENT DE LA BANNIÈRE DEPUIS LE BACKEND
  useEffect(() => {
    bannerService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.banners || []);
        setBanners(rawData);
        setTimeout(() => setLoading(false), 500);
      })
      .catch(err => {
        console.error("Erreur chargement bannière particulier:", err);
        setLoading(false);
      });
  }, []);

  // 2. FILTRAGE DE LA DONNÉE SPÉCIFIQUE 
  const pageData = banners.find(b => 
    (b.page.toLowerCase() === 'particulier' || b.page.toLowerCase() === 'particuliers') && 
    b.status.toLowerCase() === 'actif'
  );

  const getImageUrl = (path: string) => {
    if (!path) return "/images/particulars-hero.jpg"; 
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

  const [activeTab, setActiveTab] = useState(PARTICULAR_PRODUCTS[0].id);
  const currentProduct = PARTICULAR_PRODUCTS.find(p => p.id === activeTab) || PARTICULAR_PRODUCTS[0];

  if (loading) return<Loader/>

  return (
    <div className="w-full bg-[#F8FAFC]">
      {/* SECTION HERO DYNAMIQUE */}
      <PageHero 
        title={pageData ? pageData.titre : "Solutions pour Particuliers"}
        subtitle={pageData ? pageData.soustitre : "VOTRE PARTENAIRE AU QUOTIDIEN"}
        description={pageData ? pageData.description : "Simplifiez la gestion de vos finances avec nos offres conçues pour propulser vos projets personnels."}
        currentPage="Particuliers"
        backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/particulars-hero.jpg"}
      />

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-10">
          
          <aside className="w-full lg:w-1/4">
            <SideSelector 
              items={PARTICULAR_PRODUCTS} 
              activeId={activeTab} 
              onSelect={setActiveTab} 
              label="Nos Comptes"
            />
          </aside>

          <div className="flex-1">
            <AnimatePresence mode="wait">
              <ProductDetailsCard 
                key={activeTab} 
                product={currentProduct} 
              />
            </AnimatePresence>
          </div>

        </div>
      </main>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import PageHero from '../components/partials/PageHero';
import SideSelector from '../components/partials/SideSelector';
import ProductDetailsCard from '../components/produit/ProductDetailsCard';
import { BUSINESS_PRODUCTS } from '../../data/users/produit/enterprisesData';
import { bannerService } from '../../api/banner';
import { type HeroSlide } from '../../data/users/herodata';
import Loader from '../components/partials/Loader';

export default function EnterprisesPage() {
  const API_URL = "http://localhost:8000"; 
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. CHARGEMENT DE LA BANNIÈRE DEPUIS LE BACKEND
  useEffect(() => {
    bannerService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.banners || []);
        setBanners(rawData);
        setTimeout(() => setLoading(false), 1);
      })
      .catch(err => {
        console.error("Erreur chargement bannière entreprise:", err);
        setLoading(false);
      });
  }, []);

  // 2. FILTRAGE DE LA DONNÉE SPÉCIFIQUE
  const pageData = banners.find(b => 
    (b.page.toLowerCase() === 'entreprise' || b.page.toLowerCase() === 'entreprises') && 
    b.status.toLowerCase() === 'actif'
  );

  const getImageUrl = (path: string) => {
    if (!path) return "/images/hero-business.jpg"; 
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

  const [activeTab, setActiveTab] = useState(BUSINESS_PRODUCTS[0].id);
  const currentProduct = BUSINESS_PRODUCTS.find(p => p.id === activeTab) || BUSINESS_PRODUCTS[0];

  if (loading) return <Loader/>;

  return (
    <div className="w-full bg-[#F8FAFC]">
      {/* SECTION HERO DYNAMIQUE */}
      <PageHero 
        title={pageData ? pageData.titre : "Solutions pour Entreprises"}
        subtitle={pageData ? pageData.soustitre : "VOTRE CROISSANCE, NOTRE MÉTIER"}
        description={pageData ? pageData.description : "BANGE Bank accompagne les acteurs économiques du Cameroun avec des solutions de financement et de gestion sur mesure."}
        currentPage="Entreprises"
        backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/hero-business.jpg"}
      />

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="w-full lg:w-1/4">
            <SideSelector 
              items={BUSINESS_PRODUCTS} 
              activeId={activeTab} 
              onSelect={setActiveTab} 
              label="Forme Juridique"
            />
          </aside>

          {/* Détails des produits - STATIQUE */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <ProductDetailsCard 
                key={activeTab} 
                product={currentProduct} 
                ctaText="Ouvrir un compte entreprise"
                ctaLink="/contact"
                isBusiness={true}
              />
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
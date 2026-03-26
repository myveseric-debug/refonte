import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { type NewsArticle } from '../../../data/users/marketing/ActualiteData';
import { actualiteService } from '../../../api/actualite'; 

export default function NewsSection() {
  const [centerIndex, setCenterIndex] = useState(0);
  const [actualites, setActualites] = useState<NewsArticle[]>([]); 
  const API_URL = "http://localhost:8000";

  useEffect(() => {
    actualiteService.getAll()
      .then(data => {
        const rawData = Array.isArray(data) ? data : (data.actualites || data.data || []);
        setActualites(rawData);
      })
      .catch(err => {
        console.error("Erreur chargement actualités:", err);
      });
  }, []);

  useEffect(() => {
    if (actualites.length === 0) return;
    const timer = setInterval(() => {
      setCenterIndex((prev) => (prev + 1) % actualites.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [actualites.length]);

  const nextSlide = () =>
    setCenterIndex((prev) => (prev + 1) % actualites.length);

  const prevSlide = () =>
    setCenterIndex((prev) => (prev - 1 + actualites.length) % actualites.length);

  // GESTION D'IMAGE
  const getImg = (path: string) => path.startsWith('http') ? path : `${API_URL}${path}`;

  if (actualites.length === 0) return null;

  return (
    <section className="py-15 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="flex justify-between items-end mb-5">
          <div className="space-y-4">
            <span className="text-(--primary-color) font-semibold uppercase tracking-widest text-sm">
              Actualités
            </span>
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
              L’actualité institutionnelle
            </h2>
            <div className="w-16 h-1 bg-(--primary-color)"></div>
          </div>

          <Link
            to="/actualite"
            className="inline-flex items-center gap-2 text-(--primary-color) font-semibold hover:gap-3 transition-all"
          >
            Voir toutes les actualités
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* SLIDER */}
        <div className="relative flex justify-center items-center h-130">

          {actualites.map((article, i) => {
            let position = i - centerIndex;
            const total = actualites.length;

            if (position < -Math.floor(total / 2)) position += total;
            if (position > Math.floor(total / 2)) position -= total;

            const isActive = position === 0;

            return (
              <motion.div
                key={article.id}
                initial={false}
                animate={{
                  x: position * 380,
                  scale: isActive ? 1 : 0.85,
                  opacity: isActive ? 1 : 0.4,
                  zIndex: isActive ? 30 : 10,
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute w-90 cursor-pointer"
                onClick={() => setCenterIndex(i)}
              >
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full">

                  {/* IMAGE */}
                  <div className="h-56 overflow-hidden">
                    <img
                      src={getImg(article.image)}
                      alt={article.titre}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* CONTENT */}
                  <div
                    className={`p-6 space-y-4 transition-colors duration-500 ${
                      isActive
                        ? "bg-(--primary-color) text-white"
                        : "bg-white text-gray-800"
                    }`}
                  >
                    <p className={`text-[10px] font-black uppercase tracking-widest ${
                        isActive ? "text-green-200" : "text-(--primary-color)"
                      }`}
                    >
                      Bange Bank • {article.date_actu}
                    </p>

                    <h4 className="text-lg font-bold leading-snug line-clamp-2 h-14">
                      {article.titre}
                    </h4>

                    <Link
                      to={`/actualite/detail/${article.id}`}
                      className={`inline-flex items-center gap-2 font-bold text-xs uppercase tracking-wider ${
                        isActive ? "text-white" : "text-(--primary-color)"
                      }`}
                    >
                      Lire l'article
                      <ArrowRight size={16} />
                    </Link>
                  </div>

                </div>
              </motion.div>
            );
          })}

          {/* NAVIGATION */}
          <div className="absolute inset-x-0 flex justify-between px-2 z-40 pointer-events-none">
            <button
              onClick={prevSlide}
              className="pointer-events-auto p-3 rounded-full bg-white border border-gray-200 shadow-md hover:bg-(--primary-color) hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={nextSlide}
              className="pointer-events-auto p-3 rounded-full bg-white border border-gray-200 shadow-md hover:bg-(--primary-color) hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
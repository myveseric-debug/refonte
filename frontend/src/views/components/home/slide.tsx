import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { HERO_SLIDES } from "../../../data/users/home/herodata"; // Tes données par défaut
import { bannerService } from "../../../api/banner";
import { type HeroSlide } from "../../../data/users/herodata";

export default function HeroCarousel() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const API_URL = "http://localhost:8000";

  // --- 1. RÉCUPÉRATION DES DONNÉES ---
 useEffect(() => {
    bannerService.getAll()
      .then(data => {
        const filtered = data.filter((s: HeroSlide) => 
          s.page.toLowerCase() === 'home' && 
          s.status.toLowerCase() === 'actif' &&
          (s.type.toLowerCase() === 'carousel' || s.type.toLowerCase() === 'caroussel')
        ).sort((a: HeroSlide, b: HeroSlide) => a.ordre - b.ordre);

        if (filtered.length > 0) {
          setSlides(filtered);
        } else {
          setSlides(HERO_SLIDES as unknown as HeroSlide[]);
        }
        setLoading(false);
      })
      .catch(() => {
        setSlides(HERO_SLIDES as unknown as HeroSlide[]);
        setLoading(false);
      });
  }, []);

  const nextSlide = useCallback(() => {
    if (slides.length === 0) return;
    setCurrent((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  }, [slides.length]);

  const prevSlide = () => {
    if (slides.length === 0) return;
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    if (slides.length > 0) {
      const timer = setInterval(nextSlide, 5000);
      return () => clearInterval(timer);
    }
  }, [nextSlide, slides.length]);

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2 + i * 0.15,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    }),
  };

  // Gestion de l'URL de l'image
  const getImgSrc = (slide: HeroSlide) => {
    if (slide.image.startsWith('/images') || slide.image.startsWith('http')) return slide.image;
    return `${API_URL}${slide.image}`;
  };

  if (loading || slides.length === 0) return <div className="w-full h-[55vh] lg:h-[80vh] bg-slate-950" />;

  return (
    <section className="relative w-full h-[55vh] min-h-95 lg:h-[80vh] bg-slate-950 overflow-hidden font-sans">
      
      <AnimatePresence initial={false} mode="wait">
        {slides.map((slide, index) =>
          index === current && (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              {/* IMAGE */}
              <img
                src={getImgSrc(slide)}
                alt={slide.titre}
                className="absolute inset-0 w-full h-full object-cover object-[70%_center] md:object-center"
              />

              <div className="absolute inset-0 bg-black/40 z-10" />
              <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/30 to-transparent z-10" />

              {/* CONTENT */}
              <div className="absolute inset-0 z-20 flex items-center">
                <div className="w-full -translate-y-4 md:-translate-y-8">
                  <div className="max-w-7xl mx-auto px-7 md:px-15">
                    <div className="max-w-3xl space-y-5 md:space-y-6">

                      {/* TITRE */}
                      <motion.h2
                        custom={1}
                        variants={textVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl
                          font-bold  text-white leading-[1.15] tracking-tight drop-shadow-lg"
                      >
                        {slide.titre}
                      </motion.h2>

                      {/* DESCRIPTION */}
                      <motion.p
                        custom={2}
                        variants={textVariants}
                        initial="hidden"
                        animate="visible"
                        className=" text-sm sm:text-base md:text-lg p-3 text-gray-200 font-medium
                          leading-relaxed max-w-2xl ">
                        {slide.description}
                      </motion.p>

                      <motion.div
                        custom={3}
                        variants={textVariants}
                        initial="hidden"
                        animate="visible"
                        className="w-20 h-1 bg-(--secondary-color3) rounded-full"
                      />

                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          )
        )}
      </AnimatePresence>

      {/* Les Boutons*/}
      <div className="absolute bottom-8 right-8 md:right-15 z-30 flex gap-3">
        <button
          onClick={prevSlide}
          className="p-2 rounded-4xl backdrop-blur-md text-white border border-white/20 bg-slate-50/10 hover:bg-(--primary-color) cursor-pointer hover:scale-105 transition-all shadow-xl active:scale-90"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={nextSlide}
          className="p-2 rounded-4xl backdrop-blur-md text-white border border-white/20 bg-slate-50/10 hover:bg-(--primary-color) cursor-pointer hover:scale-105 transition-all shadow-xl active:scale-90"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* INDICATORS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-3 rounded-full transition-all duration-500 cursor-pointer ${
              current === i
                ? "w-10 bg-(--primary-color)"
                : "w-3 bg-white"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
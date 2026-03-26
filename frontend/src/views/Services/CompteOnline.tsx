import { useState,useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, User, Building2, Check } from "lucide-react";
import { type HeroSlide } from '../../data/users/herodata'; 
import { bannerService } from '../../api/banner';
import { STEPS_GUIDE, FORM_STEPS } from "../../data/users/service/onlinecompte";
import PageHero from "../components/partials/PageHero";

export default function BecomeClient() {

  const API_URL = "http://localhost:8000"; 
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBusiness, setIsBusiness] = useState<boolean | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  
    // 1. CHARGEMENT DES DONNÉES DEPUIS LE BACKEND
    useEffect(() => {
      bannerService.getAll()
        .then(data => {
          setBanners(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Erreur chargement bannière contact:", err);
          setLoading(false);
        });
    }, []);
  
  
  
    const pageData = banners.find(b => 
      b.page.toLowerCase() === 'onlinecompte' && 
      b.type.toUpperCase() === 'STATIC' &&
      b.status.toLowerCase() === 'actif'
    );
  
    // 3. GESTION DE L'IMAGE 
    const getImageUrl = (path: string) => {
      if (!path) return "/images/hero/default-contact.png"; 
      return path.startsWith('http') ? path : `${API_URL}${path}`;
    };
  
    if (loading) return <div className="h-screen flex items-center justify-center font-bold uppercase tracking-widest text-gray-400">Chargement...</div>;

  const activeSteps =
    isBusiness === null
      ? ["Identification"]
      : isBusiness
      ? FORM_STEPS.ENTREPRISE
      : FORM_STEPS.PARTICULIER;

  const handleNext = () =>
    setCurrentStep((prev) => Math.min(prev + 1, activeSteps.length - 1));

  const handlePrev = () => {
    if (currentStep === 0) {
      setIsBusiness(null);
    } else {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 font-sans">
      
      <PageHero 
        title={pageData ? pageData.titre : "Ouvrir un compte en ligne"}
        subtitle={pageData ? pageData.soustitre : "DEVENEZ CLIENT BANGE"}
        description={pageData ? pageData.description : "Votre demande d’ouverture de compte en ligne est simple, rapide et sécurisée."}
        currentPage="Compte en ligne"
        backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/hero/hero-opening.jpg"}
      />

      {/* GUIDE */}
      <section className="py-24 border-b bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 uppercase italic">
              Comment ouvrir un compte ?
            </h2>
            <div className="w-16 h-1 bg-(--primary-color) mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {STEPS_GUIDE.map((step) => (
              <motion.div
                key={step.id}
                whileHover={{ y: -6 }}
                className="flex gap-6 p-8 rounded-xl border border-(--primary-color) bg-(--secondary-color3)/25 shadow-sm hover:shadow-xl transition"
              >
                <div className="w-12 h-12 rounded-4xl bg-(--primary-color) text-white flex items-center justify-center font-bold shadow-md">
                  {step.id}
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-gray-900 uppercase text-lg">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-[15px] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMULAIRE */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-14">
            {/* SIDEBAR PROGRESSION */}
            <div className="lg:col-span-4 lg:sticky top-32 h-fit">
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <div className="mb-10">
                  <p className="text-xs uppercase tracking-widest text-(--primary-color) font-bold">
                    Étapes
                  </p>
                  <h3 className="text-xl font-bold text-gray-900 mt-2">
                    Votre progression
                  </h3>
                </div>

                <div className="space-y-5">
                  {activeSteps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div
                        className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-bold transition
                        ${
                          currentStep >= idx
                            ? "bg-(--primary-color) text-white"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {currentStep > idx ? <Check size={16} /> : idx + 1}
                      </div>

                      <span
                        className={`text-sm font-medium transition
                        ${
                          currentStep === idx
                            ? "text-gray-900"
                            : "text-gray-400"
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FORM CARD */}
            <div className="lg:col-span-8">
              <motion.div
                layout
                className="bg-white rounded-3xl border border-gray-100 shadow-xl p-10 md:p-14"
              >
                <AnimatePresence mode="wait">
                  {isBusiness === null ? (
                    /* CHOIX PROFIL */
                    <motion.div
                      key="choice"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-12"
                    >
                      <div className="text-center">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                          Quel type de compte souhaitez-vous ?
                        </h3>

                        <p className="text-gray-400 text-sm mt-2">
                          Choisissez votre profil pour commencer
                        </p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-8">
                        {/* PARTICULIER */}
                        <button
                          onClick={() => setIsBusiness(false)}
                          className="group p-10 rounded-2xl border border-gray-200 hover:border-(--primary-color) hover:shadow-lg transition text-center"
                        >
                          <div className="w-16 h-16 mx-auto rounded-xl bg-slate-100 flex items-center justify-center text-(--primary-color) mb-4 group-hover:scale-110 transition">
                            <User size={30} />
                          </div>

                          <h4 className="font-bold text-gray-900 uppercase text-sm">
                            Particulier
                          </h4>
                        </button>

                        {/* ENTREPRISE */}
                        <button
                          onClick={() => setIsBusiness(true)}
                          className="group p-10 rounded-2xl border border-gray-200 hover:border-(--primary-color) hover:shadow-lg transition text-center"
                        >
                          <div className="w-16 h-16 mx-auto rounded-xl bg-slate-100 flex items-center justify-center text-(--primary-color) mb-4 group-hover:scale-110 transition">
                            <Building2 size={30} />
                          </div>

                          <h4 className="font-bold text-gray-900 uppercase text-sm">
                            Entreprise
                          </h4>
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    /* ETAPES */
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-10"
                    >
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-gray-900 uppercase">
                          {isBusiness
                            ? "Compte Entreprise"
                            : "Compte Particulier"}
                        </h3>

                        <p className="text-(--primary-color) text-xs font-bold tracking-widest mt-2 uppercase">
                          {activeSteps[currentStep]}
                        </p>
                      </div>

                      {/* FORM CONTENT */}
                      <div className="min-h-62.5 rounded-2xl border border-dashed border-gray-200 bg-slate-50 flex items-center justify-center p-10">
                        <p className="text-gray-400 text-center">
                          Les champs du formulaire pour
                          <br />
                          <span className="font-semibold text-gray-900">
                            {activeSteps[currentStep]}
                          </span>{" "}
                          apparaîtront ici
                        </p>
                      </div>

                      {/* NAVIGATION */}
                      <div className="flex justify-between pt-6 border-t">
                        <button
                          onClick={handlePrev}
                          className="flex items-center gap-2 text-gray-400 hover:text-gray-900 text-sm font-semibold"
                        >
                          <ChevronLeft size={18} />
                          Précédent
                        </button>

                        <button
                          onClick={handleNext}
                          className="flex items-center gap-2 bg-(--primary-color) text-white px-8 py-3 rounded-xl text-sm font-semibold hover:scale-105 transition"
                        >
                          Suivant
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
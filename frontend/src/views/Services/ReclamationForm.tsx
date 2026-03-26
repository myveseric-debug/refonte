import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {  ChevronLeft,  AlertCircle, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/partials/PageHero';

// --- INTERFACES ---
interface FormData {
  agence: string;
  intitule: string;
  numeroCompte: string;
  cle: string;
  numeroCarte: string;
  objet: string;
  message: string;
  email: string;
  telephone: string;
}

const STEPS_GUIDE = [
  { id: 1, title: "RENSEIGNEZ VOTRE COMPTE", desc: "Indiquez l'agence, votre nom, numéro de compte et carte." },
  { id: 2, title: "DÉCRIVEZ LE PROBLÈME", desc: "Expliquez clairement le dysfonctionnement que vous souhaitez signaler." },
  { id: 3, title: "PRÉCISEZ L'OBJET", desc: "Sélectionnez ce que vous attendez du traitement de votre réclamation." },
  { id: 4, title: "VALIDEZ ET SOUMETTEZ", desc: "Confirmez vos informations, signez et envoyez le formulaire." }
];

export default function ReclamationForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  
  const [formData, setFormData] = useState<FormData>({
    agence: '',
    intitule: '',
    numeroCompte: '',
    cle: '',
    numeroCarte: '',
    objet: '',
    message: '',
    email: '',
    telephone: ''
  });

  // Gestion des changements de saisie
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors.includes(name)) {
      setErrors(errors.filter(err => err !== name));
    }
  };

  // Validation de l'étape actuelle
  const validateStep = () => {
    const newErrors: string[] = [];
    if (currentStep === 1) {
      if (!formData.agence) newErrors.push('agence');
      if (!formData.intitule) newErrors.push('intitule');
      if (!formData.numeroCompte) newErrors.push('numeroCompte');
    } else if (currentStep === 2) {
      if (!formData.message) newErrors.push('message');
    } else if (currentStep === 3) {
      if (!formData.objet) newErrors.push('objet');
    } else if (currentStep === 4) {
      if (!formData.email) newErrors.push('email');
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }
  };

  const isError = (name: string) => errors.includes(name);

  return (
    <div className="w-full bg-[#FDFDFD]">
      <PageHero 
        title="Soumettre une réclamation"
        subtitle="NOUS SOMMES À VOTRE ÉCOUTE"
        description="Suivez les étapes pour que votre demande soit traitée dans les meilleurs délais par nos experts BANGE."
        currentPage="Réclamation en ligne"
        backgroundImage="/images/hero-reclamation.jpg"
      />

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* --- CÔTÉ GAUCHE : LA PROCÉDURE (IMAGE 1) --- */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
            <div className="space-y-2 mb-10">
               <span className="text-[10px] font-(--font-bange-main) text-[#2A8A42] uppercase tracking-[0.3em]">Étape par étape</span>
               <h2 className="text-3xl font-(--font-bange-main) text-gray-900 leading-tight">Comment ça marche ?</h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {STEPS_GUIDE.map((step) => (
                <div 
                  key={step.id}
                  className={`p-6 rounded-4xl border transition-all duration-500 flex gap-5 ${
                    currentStep === step.id 
                    ? "bg-white border-[#2A8A42] shadow-2xl scale-105" 
                    : "bg-[#E9F0EB]/40 border-transparent opacity-60"
                  }`}
                >
                  <div className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center font-black text-white shadow-md transition-colors ${
                    currentStep >= step.id ? "bg-[#2A8A42]" : "bg-gray-300"
                  }`}>
                    {step.id}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[20px] text-gray-900 font-semibold uppercase tracking-tight">{step.title}</h4>
                    <p className="text-[15px] text-gray-500 leading-relaxed font-medium">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* --- CÔTÉ DROIT : LE FORMULAIRE (IMAGE 2) --- */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-[3.5rem] shadow-2xl shadow-slate-200 border border-white p-8 md:p-14 relative">
              
              {/* Stepper Progress Horizontal (Style Image 2 haut) */}
              <div className="flex justify-between items-center mb-16 max-w-2xl mx-auto">
                 {STEPS_GUIDE.map((s, i) => (
                   <React.Fragment key={s.id}>
                    <div className="flex flex-col items-center gap-2 relative">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                        currentStep >= s.id ? "bg-[#2A8A42] text-white shadow-lg" : "bg-gray-100 text-gray-400"
                      }`}>
                        {currentStep > s.id ? <CheckCircle2 size={16}/> : s.id}
                      </div>
                      <span className={`absolute top-10 whitespace-nowrap text-[9px] font-bold uppercase tracking-tighter ${currentStep === s.id ? "text-gray-900" : "text-gray-400"}`}>
                        {s.title.split(' ')[0]}
                      </span>
                    </div>
                    {i < 3 && <div className={`grow h-px mx-4 transition-colors duration-700 ${currentStep > s.id ? "bg-[#2A8A42]" : "bg-gray-100"}`} />}
                   </React.Fragment>
                 ))}
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="max-w-2xl mx-auto">
                <AnimatePresence mode="wait">
                  
                  {/* ÉTAPE 1 : INFOS BANCAIRES */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <div className="text-center space-y-2">
                         <h3 className="text-2xl font-bold text-gray-900 tracking-tight">Soumettez votre réclamation</h3>
                         <p className="text-sm text-gray-400 font-medium">Ces données nous permettent d'identifier rapidement votre compte.</p>
                      </div>

                      <div className="space-y-6">
                        {/* Agence */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Agence *</label>
                          <select 
                            name="agence" value={formData.agence} onChange={handleChange}
                            className={`w-full px-6 py-4 bg-gray-50 border rounded-2xl outline-none font-bold text-gray-700 transition-all ${isError('agence') ? 'border-red-500 ring-4 ring-red-50' : 'border-transparent focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white'}`}
                          >
                            <option value="">Veuillez choisir ...</option>
                            <option value="akwa">Agence Douala Akwa</option>
                            <option value="hippo">Agence Yaoundé Hippodrome</option>
                          </select>
                        </div>

                        {/* Intitulé */}
                        <div className="space-y-1.5 relative">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Intitulé du compte *</label>
                          <input 
                            type="text" name="intitule" value={formData.intitule} onChange={handleChange}
                            placeholder="Saisissez l'intitulé de votre compte"
                            className={`w-full px-6 py-4 bg-gray-50 border rounded-2xl outline-none font-bold text-gray-700 transition-all ${isError('intitule') ? 'border-red-500 ring-4 ring-red-50' : 'border-transparent focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white'}`}
                          />
                          {isError('intitule') && <AlertCircle className="absolute right-4 top-9.5 text-red-500" size={18} />}
                        </div>

                        {/* Numéro & Clé */}
                        <div className="grid grid-cols-4 gap-4">
                          <div className="col-span-3 space-y-1.5 relative">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Numéro de compte *</label>
                            <input 
                              type="text" name="numeroCompte" value={formData.numeroCompte} onChange={handleChange}
                              placeholder="Entrez votre numéro de compte (11 chiffres)"
                              className={`w-full px-6 py-4 bg-gray-50 border rounded-2xl outline-none font-bold text-gray-700 transition-all ${isError('numeroCompte') ? 'border-red-500 ring-4 ring-red-50' : 'border-transparent focus:ring-4 focus:ring-[#2A8A42]/5 focus:bg-white'}`}
                            />
                             {isError('numeroCompte') && <AlertCircle className="absolute right-4 top-9.5 text-red-500" size={18} />}
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2 text-center block">Clé</label>
                            <input type="text" name="cle" value={formData.cle} onChange={handleChange} placeholder="RI" className="w-full px-2 py-4 bg-gray-50 border-none rounded-2xl font-bold text-center outline-none" />
                          </div>
                        </div>

                        {/* Carte */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Numéro d'identification de la carte de retrait</label>
                          <input type="text" name="numeroCarte" value={formData.numeroCarte} onChange={handleChange} placeholder="Entrez le numéro de votre carte" className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl font-bold text-gray-700 outline-none" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* AUTRES ÉTAPES SIMPLIFIÉES POUR L'EXEMPLE */}
                  {currentStep > 1 && (
                    <motion.div key="others" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center space-y-4">
                       <div className="w-16 h-16 bg-green-50 text-[#2A8A42] rounded-full flex items-center justify-center mx-auto">
                          <CheckCircle2 size={32} />
                       </div>
                       <h3 className="text-xl font-bold">Étape {currentStep} en cours de saisie...</h3>
                       <p className="text-gray-400 text-sm">Continuez à remplir les informations pour l'objet {currentStep === 2 ? "le problème" : "la validation"}.</p>
                    </motion.div>
                  )}

                </AnimatePresence>

                {/* --- NAVIGATION --- */}
                <div className="mt-16 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(prev => prev - 1)}
                    className={`flex items-center gap-2 font-black text-[10px] uppercase tracking-widest transition-all ${
                      currentStep === 1 ? "opacity-0 pointer-events-none" : "text-gray-400 hover:text-gray-900 cursor-pointer"
                    }`}
                  >
                    <ChevronLeft size={16} /> Précédent
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="bg-[#2A8A42] text-white px-14 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-green-900/20 hover:bg-[#237035] hover:-translate-y-1 active:scale-95 transition-all cursor-pointer"
                  >
                    {currentStep === 4 ? "Soumettre" : "Suivant"}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
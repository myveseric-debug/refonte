import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { newsletterService } from '../../../api/newletter';

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Appel au service axios
      await newsletterService.subscribe(email);
      
      // Si succès
      setIsSubscribed(true);
      setEmail("");
      
      // Réinitialisation de la vue succès après 6 secondes
      setTimeout(() => {
        setIsSubscribed(false);
      }, 5000);

    } catch (err: unknown) {
      console.error("Erreur newsletter:", err);
      
      // Gestion des erreurs spécifiques (ex: déjà inscrit)
      if (axios.isAxiosError(err) && err.response?.status === 422) {
        setError("Cette adresse email est déjà inscrite à notre newsletter.");
      } else {
        setError("Une erreur est survenue. Veuillez réessayer plus tard.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-20 bg-(--secondary-color2)/5">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-10 leading-tight uppercase italic" style={{ fontFamily: 'var(--font-bange-main)' }}>
          Inscrivez-vous à notre Newsletter
        </h2>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
        >
          {/* --- COLONNE GAUCHE (BRANDING) --- */}
          <div className="p-10 md:p-14 bg-(--primary-color) text-white flex flex-col justify-center space-y-6 relative overflow-hidden">
            {/* Décoration en arrière-plan */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20" />

            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg relative z-10">
              <Mail size={28} />
            </div>

            <div className="space-y-4 relative z-10">
              <span className="text-(--secondary-color3) font-black uppercase tracking-[0.2em] text-xs">
                Exclusivité BANGE
              </span>
              <h2 className="text-3xl md:text-4xl font-black leading-tight uppercase italic" style={{ fontFamily: 'var(--font-bange-main)' }}>
                Restez informé de nos actualités
              </h2>
            </div>

            <p className="text-white/80 leading-relaxed max-w-md font-medium italic relative z-10">
              Recevez nos communications officielles, conseils financiers 
              et informations sur nos nouveaux services directement dans votre boîte mail.
            </p>
          </div>

          {/* --- COLONNE DROITE (FORMULAIRE) --- */}
          <div className="p-10 md:p-14 flex items-center bg-white">
            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="w-full space-y-8"
                >
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-gray-900 uppercase tracking-tighter" style={{ fontFamily: 'var(--font-bange-main)' }}>
                      Rejoignez-nous
                    </h3>
                    <p className="text-gray-500 text-sm font-medium">
                      Votre adresse email est en sécurité avec Bange Bank.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="relative group">
                      <Mail
                        className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-(--primary-color)'}`}
                        size={20}
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading}
                        placeholder="votre@email.com"
                        className={`w-full pl-14 pr-5 py-4 border-2 rounded-2xl outline-none transition-all font-bold text-gray-700 bg-gray-50/50
                          ${error ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-(--primary-color) focus:bg-white'}
                        `}
                      />
                    </div>

                    {/* Message d'erreur dynamique */}
                    {error && (
                      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-600 text-xs font-bold italic px-2">
                        <AlertCircle size={14} /> {error}
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-(--primary-color) text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-(--secondary-color1) transition-all flex items-center justify-center gap-3 shadow-xl shadow-green-900/20 disabled:opacity-70 disabled:cursor-not-allowed active:scale-95"
                    >
                      {isLoading ? (
                        <Loader2 className="animate-spin" size={18} />
                      ) : (
                        <>S'INSCRIRE MAINTENANT <Send size={16} /></>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center w-full space-y-6"
                >
                  <div className="w-24 h-24 bg-green-50 text-(--primary-color) rounded-full flex items-center justify-center mx-auto shadow-inner border border-green-100">
                    <CheckCircle2 size={48} className="animate-bounce" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-gray-900 uppercase italic" style={{ fontFamily: 'var(--font-bange-main)' }}>
                      Inscription Validée !
                    </h3>
                    <p className="text-gray-500 font-medium leading-relaxed italic px-4">
                      Merci pour votre confiance. Vous recevrez très prochainement nos premières actualités.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
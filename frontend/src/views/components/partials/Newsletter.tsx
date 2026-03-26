import { useState } from 'react';
import { Send, MailCheck, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { newsletterService } from '../../../api/newletter';
import axios from 'axios';

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await newsletterService.subscribe(email);
      setSubscribed(true);
      setEmail("");
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 422) {
        setError("Cet email est déjà abonné.");
      } else {
        setError("Une erreur est survenue.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-(--primary-color)">Newsletter</h4>
      
      <AnimatePresence mode="wait">
        {!subscribed ? (
          <motion.div key="form-container">
            <motion.form 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="flex items-center gap-2"
            >
              <input 
                type="email" 
                placeholder="Votre email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs focus:ring-2 focus:ring-(--primary-color)/20 focus:border-(--primary-color) outline-none transition-all w-full md:w-64 shadow-inner disabled:opacity-50"
              />
              <button 
                type="submit" 
                disabled={loading || !email}
                className="p-2.5 bg-(--primary-color) text-white rounded-xl hover:bg-[#237035] transition-colors cursor-pointer shadow-md disabled:bg-gray-400"
              >
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              </button>
            </motion.form>
            
            {/* Affichage de l'erreur si elle existe */}
            {error && (
              <motion.p 
                initial={{ opacity: 0, y: -5 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="text-red-500 text-[10px] font-bold mt-1 uppercase"
              >
                {error}
              </motion.p>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="text-(--primary-color) font-bold text-xs flex items-center gap-2 p-2 bg-green-50 rounded-xl w-fit"
          >
            <MailCheck size={16} /> Inscription validée
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
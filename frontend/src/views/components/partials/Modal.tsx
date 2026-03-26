import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * @interface ModalProps
 * @description Contrat de définition pour une modale réutilisable.
 */
interface ModalProps {
  isOpen: boolean;         // État d'ouverture
  onClose: () => void;     // Fonction de fermeture
  title?: string;          // Titre optionnel
  children: React.ReactNode; // Contenu dynamique
  maxWidth?: string;       // Taille personnalisée (ex: max-w-xl, max-w-4xl)
}

/**
 * @component Modal
 * @description Modale 
 */
export default function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  maxWidth = "max-w-xl" 
}: ModalProps) {
  


  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-200 flex items-center justify-center p-4 md:p-6">
          
          {/* --- 1. OVERLAY --- */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
          />

          {/* --- 2. CONTENEUR DE LA MODALE --- */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`relative bg-white w-full ${maxWidth} max-h-[90vh] rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col border border-white/20`}
          >
            {/* Header de la Modale */}
            <div className="p-6 md:p-4 flex justify-between items-center border-b border-gray-50">
              {title && (
                <h3 className="text-xl md:text-2xl font-black text-gray-900 tracking-tighter uppercase italic">
                  {title}
                </h3>
              )}
              <button 
                onClick={onClose}
                className="p-2.5 bg-gray-50 text-gray-400 hover:text-[#862333] hover:bg-red-50 rounded-2xl transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Corps de la Modale */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
import { motion } from 'framer-motion';
import { CheckCircle2, FileText, PiggyBank, Baby, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * @interface ProductProps
 * Contrat de données flexible pour les produits Particuliers et Entreprises.
 */
interface ProductProps {
  product: {
    id: string;
    title: string;
    description: string;
    stats: { label: string; value: string }[];
    benefits?: string[];
    documents?: string[];
    packs?: { name: string; content: string[] }[];
    subProducts?: { 
      name: string; 
      description: string; 
      deposit: string; 
      documents: string[] 
    }[];
  };
  ctaText?: string;
  ctaLink?: string;
  isBusiness?: boolean;
}

/**
 * @component ProductDetailsCard
 * Gère l'affichage dynamique des comptes, packs et conditions d'ouverture.
 */
export default function ProductDetailsCard({ 
  product, 
  ctaText = "Ouvrir votre compte", 
  ctaLink = "/#", 
  isBusiness = false 
}: ProductProps) {
  return (
    <motion.div
      key={product.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden"
    >
      <div className="p-8 md:p-12 space-y-12">
        
        {/* --- 1. EN-TÊTE : TITRE & CHIFFRES CLÉS --- */}
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl  md:text-3xl font-black text-gray-900 uppercase tracking-tighter italic">
               {product.title}
            </h2>
            <p className="text-gray-500 text-lg font-medium leading-relaxed italic border-l-4 border-[#2A8A42] pl-6">
              {product.description}
            </p>
          </div>
          
          {/* Boîte de statistiques  */}
          <div className="bg-[#F8FAFC] p-6 rounded-4xl border border-gray-100 space-y-4 shadow-inner">
            {product.stats.map((s, i) => (
              <div key={i} className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{s.label}</span>
                <span className="text-xs font-black text-[#2A8A42]">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        
        {/* CAS A : COMPTES ÉPARGNE (Fiches comparatives ) */}
        {product.subProducts ? (
          <div className="grid md:grid-cols-2 gap-8">
            {product.subProducts.map((sub, i) => (
              <div key={i} className="bg-slate-50/50 rounded-[2.5rem] border border-gray-100 p-8 space-y-6 flex flex-col h-full hover:bg-white hover:shadow-xl transition-all duration-500 group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#2A8A42] shadow-sm group-hover:scale-110 transition-transform">
                    {sub.name.toLowerCase().includes('junior') ? <Baby size={24} /> : <PiggyBank size={24} />}
                  </div>
                  <h3 className="text-lg font-black text-gray-900 leading-tight">{sub.name}</h3>
                </div>
                <p className="text-sm text-gray-500 font-medium leading-relaxed grow">{sub.description}</p>
                <div className="bg-[#2A8A42] text-white py-2 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest w-fit shadow-lg shadow-green-900/10">
                  {sub.deposit}
                </div>
                <div className="space-y-3 pt-4 border-t border-gray-200">
                  <h4 className="text-[15px] font-black text-[#862333] uppercase tracking-widest flex items-center gap-2">
                    <FileText size={14} /> Pièces requises
                  </h4>
                  {sub.documents.map((doc, j) => (
                    <div key={j} className="flex items-start gap-2 text-[7px] md:text-[17px] font-bold text-gray-600">
                      <CheckCircle2 size={12} className="text-[#2A8A42] mt-2 shrink-0" /> {doc}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* CAS B : PACKS ET SERVICES  */
          <div className="space-y-12">
            {/* Affichage des Packs (Salariés/Retraités) */}
            {product.packs && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {product.packs.map((pack, i) => (
                  <div key={i} className="p-6 bg-[#FDFDFD] border border-gray-100 rounded-4xl shadow-sm hover:shadow-md transition-all group">
                    <div className="flex items-center gap-2 mb-4 border-b border-green-50 pb-2">
                       <Gift size={14} className="text-[#2A8A42]" />
                       <h4 className="text-[#2A8A42] font-black text-lg uppercase">{pack.name}</h4>
                    </div>
                    <ul className="space-y-2">
                      {pack.content.map((item, j) => (
                        <li key={j} className="text-sm text-gray-600 font-medium flex items-start gap-2">
                          <span className="text-[#2A8A42] ">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            
            {/* SECTION DOCUMENTS GÉNÉRAUX (Entreprises ) */}
            {product.documents && product.documents.length > 0 && (
              <div className="pt-10 border-t border-gray-50">
                <div className="flex items-center gap-3 text-[#862333] mb-8">
                  <FileText size={24} />
                  <h3 className="font-black uppercase text-lg tracking-widest">
                      {isBusiness ? "Dossier Juridique Requis" : "Conditions d'ouverture"}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.documents.map((doc, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-gray-50/50 rounded-2xl border border-transparent hover:border-green-100 transition-all">
                      <CheckCircle2 size={18} className="text-[#2A8A42] shrink-0" />
                      <span className=" md:text-lg text-sm font-bold text-gray-700">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- 3. PIED DE PAGE : APPEL À L'ACTION --- */}
        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">BANGE Cmr</p>
            <p className="text-[10px] text-gray-400 italic">
              {isBusiness ? "Offre réservée aux personnes morales." : "Offre réservée aux personnes physiques."}
            </p>
          </div>
          <Link 
            to={ctaLink}
            className="bg-[#862333] text-white px-10 py-4 rounded-full font-black text-[8px] md:text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-red-900/20 hover:bg-[#6b1c29] transition-all hover:-translate-y-1 active:scale-95 text-center"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
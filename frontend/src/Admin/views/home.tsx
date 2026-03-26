import { motion } from 'framer-motion';
import { Users,  Activity, Plus, Download } from 'lucide-react';

export default function AdminHome() {
  const stats = [
    { label: "Nombre d'actualité", val: "14", trend: "+12%", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Partenaires", val: "8", trend: "Stable", color: "text-[var(--primary-color)]", bg: "bg-green-50" },
    { label: "Nombres d'utilisateurs", val: "2", trend: "+5%", color: "text-[var(--bange-bordeaux)]", bg: "bg-red-50" },
    { label: "Taux de Disponibilité", val: "99.9%", trend: "Stable", color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-10">
        
      {/* 1. EN-TÊTE DE PAGE */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-narrow font-bold text-gray-900 tracking-tighter italic uppercase">Tableau de Bord</h1>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-[10px] uppercase text-gray-500 hover:bg-gray-50 transition-all shadow-sm">
            <Download size={14} /> Rapport
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-(--primary-color) text-white rounded-xl font-bold text-[10px] uppercase shadow-lg shadow-green-900/20 hover:scale-105 transition-all cursor-pointer">
            <Plus size={14} /> Action Rapide
          </button>
        </div>
      </div>

      {/* 2. GRILLE DE STATISTIQUES (Style Bento) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white p-3 rounded-xl border border-(--secondary-color2)  shadow-lg shadow-green-200 flex flex-col justify-between h-auto relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-4 opacity-5">
                <Activity size={50} />
             </div>
             <div className="flex justify-between items-start relative z-10">
                <div className={`w-10 h-10 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center shadow-inner`}>
                  <Users size={15} />
                </div>
                <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-lg">{s.trend}</span>
             </div>
             <div className="relative z-10">
                <p className="text-xl font-narrow font-bold text-gray-900 tracking-tighter">{s.val}</p>
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">{s.label}</p>
             </div>
          </motion.div>
        ))}
      </div>

      {/* 3. SECTION BASSE (ACTIVITÉ & ACTIONS) */}
     
      
    </div>
  );
}



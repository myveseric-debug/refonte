import { motion } from 'framer-motion';
import type { Member } from '../../../data/users/about/governanceData';

export function GovernanceCard({ member }: { member: Member }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      {/* CADRE PHOTO */}
      <div className="relative aspect-4/4 rounded-xl  overflow-hidden bg-gray-100 border-4 border-white shadow-sm
       transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-green-900/10 cursor-pointer">
        
        <img 
          src={member.image} 
          alt={member.nom}
          className="w-full h-full object-cover  group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-linear-to-t from-(--primary-color)/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      </div>

      {/* TEXTE SOUS LA CARTE */}
      <div className="mt-6 space-y-1 text-center">
        <h3 className="text-gray-900 font-bold text-lg tracking-tight uppercase group-hover:text-(--primary-color) transition-colors">
          {member.nom}
        </h3>
        <p className="text-[#862333] font-bold text-[10px] uppercase tracking-[0.2em]">
          {member.role}
        </p>
      </div>
    </motion.div>
  );
}
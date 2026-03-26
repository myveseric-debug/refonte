import { motion } from 'framer-motion';
import { INSTITUTION_PILLARS } from '../../../data/users/home/aboutIdentityData';

export default function AboutIdentityContent() {
  return (
    <div className="py-20 space-y-28 bg-white">
      
      {/* --- SECTION 1 : HISTOIRE ET GROUPE --- */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1 bg-(--secondary-color3)/10 text-(--primary-color) text-xs font-bold uppercase tracking-widest rounded-md">
              Notre Institution
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
              Une filiale du <br/> 
              <span className="text-(--primary-color)">Groupe BANGE</span>
            </h2>

            <div className="w-20 h-1 bg-(--primary-color) rounded-full" />
            
            <div className="space-y-5 text-gray-700 leading-relaxed text-base">
              <p>
                BANGE Bank Cameroon S.A. est une institution financière de premier plan, 
                née de la volonté du Groupe BANGE d'étendre son expertise 
                au cœur de la zone CEMAC.
              </p>
              <p>
                Depuis notre implantation au Cameroun, nous nous positionnons 
                comme un levier de croissance pour l’économie locale, 
                en apportant des solutions financières innovantes 
                et un accompagnement de proximité.
              </p>
            </div>
          </motion.div>

          {/* VISUEL */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <img 
                src="/uploads/thumbnail/autres-services-bange-jpg-6.jpg" 
                alt="Siège BANGE" 
                className="w-full h-112.5 object-cover"
              />
            </div>

            {/* Badge institutionnel propre */}
            <div className="absolute bottom-6 right-6 bg-white px-6 py-4 rounded-xl shadow-md border border-gray-100 text-center">
              <p className="text-xl font-bold text-gray-900">CEMAC</p>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-1">
                Référence Régionale
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 2 : PILIERS --- */}
      <section className="bg-(--secondary-color3)/5 py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Une banque universelle et engagée
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-base">
              Nous couvrons l'ensemble des besoins financiers pour construire 
              un futur solide à nos clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {INSTITUTION_PILLARS.map((pillar, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-2xl border border-gray-100 hover:border-(--primary-color)/30 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 
                                bg-(--primary-color)/10 text-(--primary-color) 
                                group-hover:bg-(--primary-color) group-hover:text-white 
                                transition-all duration-300">
                  <pillar.icon size={26} />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  {pillar.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
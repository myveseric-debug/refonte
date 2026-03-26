import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="py-20 bg-(--secondary-color2)/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden shadow-xl"
          >
            <img 
              src="/images/gal5.jpg" 
              alt="BANGE Bank Cameroun"
              className="w-full h-125 object-cover"
            />
            <div className="absolute inset-0 bg-(--primary-color)/40" />
          </motion.div>

          {/* TEXTE */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >

            <div className="space-y-4">
              <span className="text-(--primary-color) font-bold uppercase tracking-widest text-sm">
                Pourquoi nous choisir ?
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                Une banque solide, proche de vous et tournée vers l’avenir.
              </h2>

              <div className="w-20 h-1 bg-(--primary-color) rounded-full"></div>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed">
              Chez BANGE Bank Cameroun, nous accompagnons particuliers et entreprises 
              avec des solutions financières modernes, sécurisées et adaptées 
              aux réalités locales.
            </p>

            <ul className="space-y-4">
              {[
                "Proximité et accompagnement personnalisé",
                "Sécurité maximale de vos fonds",
                "Innovation digitale continue",
                "Engagement fort pour le développement local"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-800 font-medium">
                  <CheckCircle2 
                    className="text-(--primary-color) mt-1" 
                    size={20} 
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 
                bg-(--primary-color) 
                text-white 
                px-8 py-4 
                rounded-full 
                font-semibold 
                shadow-md 
                hover:bg-(--secondary-color1) 
                transition-all duration-300"
              >
                En savoir plus
                <ArrowRight size={20} />
              </Link>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { QUICK_SERVICES } from '../../../data/users/home/servicesData';

export default function QuickServices() {

  return (
    <section className="py-20  ">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-10 space-y-6"
        >
          <span className="text-(--primary-color) font-bold uppercase tracking-widest text-sm">
            Nos Services
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Des solutions adaptées à chaque besoin
          </h2>

          <div className="w-24 h-1 bg-(--primary-color) mx-auto rounded-full"></div>

          <p className="text-gray-700 text-lg">
            Découvrez l’ensemble des services financiers proposés par BANGE Bank Cameroun.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8  ">

          {QUICK_SERVICES.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link
                to={service.path}
                className="
                  group bg-(--secondary-color3)/5 border border-(--primary-color)/50 p-8 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-2
                  transition-all duration-300 flex flex-col h-full
                "
              >

                {/* ICON */}
                <div className="
                  w-16 h-16 bg-(--secondary-color3)/20  text-(--primary-color)  rounded-xl flex items-center justify-center
                  mb-6 group-hover:bg-(--primary-color) group-hover:text-white transition-all duration-300
                ">
                  <service.icon size={28} />
                </div>

                {/* TITLE */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>

                {/* DESC */}
                <p className="text-gray-700 leading-relaxed text-base mb-6">
                  {service.desc}
                </p>

                {/* CTA */}
                <div className="
                  mt-auto
                  flex items-center gap-2
                  text-(--primary-color)
                  font-semibold
                  group-hover:gap-3
                  transition-all
                ">
                  Découvrir
                  <ArrowRight size={18} />
                </div>

              </Link>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
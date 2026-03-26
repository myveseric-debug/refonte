import React, { useState, useEffect } from 'react';
import { motion ,AnimatePresence} from 'framer-motion';
import { MapPin, Phone, Send, Clock,  Mail } from 'lucide-react';
import PageHero from '../components/partials/PageHero';
import { type HeroSlide } from '../../data/users/herodata'; 
import { bannerService } from '../../api/banner';
import Loader from '../components/partials/Loader'; 


export default function ContactPage() {
  const API_URL = "http://localhost:8000"; 
  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    civilite: 'M',
    prenom: '',
    nom: '',
    pays: 'Cameroun',
    email: '',
    telephone: '',
    isClient: 'Non',
    agence: '',
    objet: '',
    message: ''
  });

  // 1. CHARGEMENT DES DONNÉES DEPUIS LE BACKEND
  useEffect(() => {
    bannerService.getAll()
      .then(data => {
        setBanners(data);
        setTimeout(() => setLoading(false), 1);
      })
      .catch(err => {
        console.error("Erreur chargement bannière contact:", err);
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulaire BANGE envoyé :", formData);
    alert("Votre message a été transmis avec succès.");
  };

  const pageData = banners.find(b => 
    b.page.toLowerCase() === 'contact' && 
    b.type.toUpperCase() === 'STATIC' &&
    b.status.toLowerCase() === 'actif'
  );

  // 3. GESTION DE L'IMAGE 
  const getImageUrl = (path: string) => {
    if (!path) return "/images/hero/default-contact.png"; 
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

if(loading) return  <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

  return (
    <>
      <div className="w-full bg-[#F7F8FA]">
        <PageHero 
          title={pageData ? pageData.titre : "Contactez-nous"}
          subtitle={pageData ? pageData.soustitre : "LAISSEZ-NOUS UN MESSAGE"}
          description={pageData ? pageData.description : "Nos conseillers sont à votre écoute."}
          currentPage="contact"
          backgroundImage={pageData ? getImageUrl(pageData.image) : "/images/hero/contact.png"}
        />
        
        <main className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-5 gap-12 items-start">

            {/* --- COLONNE GAUCHE : INFOS DE CONTACT --- */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-md space-y-8">
                <h3 className="text-2xl font-bold text-gray-900 tracking-tight italic">Nos coordonnées</h3>

                <div className="space-y-6">
                  <div className="flex gap-5 group">
                    <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 uppercase text-xs tracking-widest mb-1">Notre siège</p>
                      <p className="text-sm text-gray-700 leading-relaxed">Centre commercial du Hilton,<br/>Boulevard du 20 mai, Yaounde, Cameroun</p>
                    </div>
                  </div>

                  <div className="flex gap-5 group">
                    <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 uppercase text-xs tracking-widest mb-1">Téléphone</p>
                      <p className="text-sm text-gray-700 font-medium">(+237) 693 37 77 00</p>
                    </div>
                  </div>

                  <div className="flex gap-5 group">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 uppercase text-xs tracking-widest mb-1">Email</p>
                      <p className="text-sm text-gray-700 font-medium">Info@bangecmr.com</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 flex flex-col gap-1 text-gray-600 text-[10px] font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>Lun - Ven : 08h00 - 17h30</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>Sam : 10h00 - 16h00</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* --- COLONNE DROITE : FORMULAIRE BANGE --- */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-8 tracking-tight uppercase">Laissez-nous un message</h3>

                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* CIVILITÉ */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Civilité <span className="text-red-500">*</span></label>
                    <div className="flex gap-6">
                      {['M', 'Mme'].map((opt) => (
                        <label key={opt} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="civilite"
                            value={opt}
                            checked={formData.civilite === opt}
                            onChange={(e) => setFormData({ ...formData, civilite: e.target.value })}
                            className="w-4 h-4 text-green-600 border-gray-300"
                          />
                          <span className="text-sm font-medium text-gray-700">{opt} *</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* PRÉNOM & NOM */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Prénom <span className="text-red-500">*</span></label>
                      <input
                        type="text" required placeholder="Votre prénom"
                        className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-100 transition-all font-medium"
                        onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Nom <span className="text-red-500">*</span></label>
                      <input
                        type="text" required placeholder="Votre nom"
                        className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-100 transition-all font-medium"
                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* PAYS & EMAIL */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2 relative">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Pays de résidence <span className="text-red-500">*</span></label>
                      <input
                        type="text" required placeholder="Ex: Cameroun"
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-100 transition-all font-medium"
                        onChange={(e) => setFormData({ ...formData, pays: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Adresse email <span className="text-red-500">*</span></label>
                      <input
                        type="email" required placeholder="exemple@bange.cm"
                        className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-100 transition-all font-medium"
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* TÉLÉPHONE & CLIENT */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Numéro de téléphone <span className="text-red-500">*</span></label>
                      <input
                        type="tel" required placeholder="+237 ..."
                        className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-100 transition-all font-medium"
                        onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Êtes-vous client de BANGE ? <span className="text-red-500">*</span></label>
                      <div className="flex gap-6 mt-1">
                        {['Oui', 'Non'].map((opt) => (
                          <label key={opt} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="isClient"
                              value={opt}
                              checked={formData.isClient === opt}
                              onChange={(e) => setFormData({ ...formData, isClient: e.target.value })}
                              className="w-4 h-4 text-green-600 border-gray-300"
                            />
                            <span className="text-sm font-medium text-gray-700">{opt} *</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* AGENCE & OBJET */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Agence <span className="text-red-500">*</span></label>
                      <select
                        className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-100 transition-all font-medium text-gray-700 appearance-none"
                        onChange={(e) => setFormData({ ...formData, agence: e.target.value })}
                      >
                        <option>Agence Akwa</option>
                        <option>Agence Hippodrome</option>
                        <option>Agence Bonamoussadi</option>
                        <option>Agence Kribi</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Objet de votre demande <span className="text-red-500">*</span></label>
                      <input
                        type="text" required placeholder="Ex: Ouverture de compte"
                        className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-100 transition-all font-medium"
                        onChange={(e) => setFormData({ ...formData, objet: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* COMMENTAIRE */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Commentaire <span className="text-red-500">*</span></label>
                    <textarea
                      rows={4} required
                      placeholder="Décrivez vos besoins ici"
                      className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-100 transition-all font-medium resize-none"
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                  </div>

                  {/* BOUTON ENVOI */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-10 py-3 rounded-xl font-bold text-[11px] uppercase tracking-[0.15em] shadow-md hover:bg-green-700 hover:scale-105 transition-all flex items-center gap-2"
                    >
                      <span>Envoyez votre Message</span>
                      <Send size={16} />
                    </button>
                  </div>

                </form>
              </div>
            </motion.div>

          </div>
        </main>
      </div>
    </>
  );
}
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Linkedin, Twitter, Instagram, Phone, Mail, ChevronRight, ChevronUp } from 'lucide-react';
import { FOOTER_LINKS } from '../../../data/users/footerData';
import Newsletter from './Newsletter';
import { QRCodeCanvas } from 'qrcode.react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [whatsappUrl] = useState('https://wa.me/+237693377700');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const titleStyle = "text-[12px] font-black uppercase border-b-2 w-fit pb-1 mb-6";

  return (
<footer className="relative w-full bg-white font-sans overflow-hidden">      
      <div className="h-1.5 w-full bg-(--primary-color)" />

      <div className="max-w-7xl mx-auto px-6 pt-18">
        
        {/* GRID PRINCIPALE */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12 -mt-8.75 relative z-10">
          
          {/* 1. IDENTITÉ */}
          <div className="space-y-4">
            <Link to="/" className="inline-block transition-transform hover:scale-105">
              <img src="/images/logo.png" alt="BANGE Logo" className="h-10 md:h-14 w-auto object-contain" />
            </Link>
            <div className="space-y-2">
               <h4 className="text-md font-black text-gray-900 tracking-tighter leading-none italic uppercase">
                BANGE BANK <br/> <span className="text-(--primary-color)">CAMEROUN</span>
               </h4>
               <p className="text-gray-500 text-[12px] leading-snug">
                 Siège Social<br/>
                 Centre commercial du Hilton,<br />
                 Boulevard du 20 mai
               </p>
            </div>
            <div className="flex gap-2 pt-2">
              {[Facebook, Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-(--primary-color) transition-all duration-300">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* 2. LIENS UTILES */}
          <div className="space-y-6">
            <h4 className={`${titleStyle} text-(--primary-color) border-(--primary-color)`}>
              Liens utiles
            </h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.institution.slice(0, 5).map((l, i) => (
                <li key={i}>
                  <Link to={l.path} className="text-[13px] font-bold text-gray-700 hover:text-(--primary-color) flex items-center gap-2 transition-all group">
                    <ChevronRight size={14} className="text-green-950 group-hover:translate-x-1 transition-transform" />
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. SERVICES */}
          <div className="space-y-6">
            <h4 className={`${titleStyle} text-(--primary-color) border-(--primary-color)`}>
              Services
            </h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.products.slice(0, 5).map((l, i) => (
                <li key={i}>
                  <Link to={l.path} className="text-[13px] font-bold text-gray-700 hover:text-(--primary-color) flex items-center gap-2 transition-all group">
                    <ChevronRight size={14} className="text-green-950 group-hover:translate-x-1 transition-transform" />
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. CONTACT & NEWSLETTER */}
          <div className="space-y-6">
            <h4 className={`${titleStyle} text-(--primary-color) border-(--primary-color)`}>
              Contact
            </h4>
            <div className="space-y-3">
              <a href="mailto:info@bangecmr.com" className="flex items-center gap-2 text-[12px] font-bold text-gray-700 hover:text-(--primary-color) transition-colors">
                <Mail size={16} className="text-green-800" />
                info@bangecmr.com
              </a>
              <a href="tel:233421212" className="flex items-center gap-2 text-[12px] font-bold text-gray-700 hover:text-(--primary-color) transition-colors">
                <Phone size={16} className="text-green-800" />
                (+237) 693 377 700
              </a>
            </div>
            <div className="pt-4 border-t border-gray-100">
               <Newsletter />
            </div>
          </div>

          {/* 5. WHATSAPP QR CODE  */}
          <div className="space-y-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h4 className={`${titleStyle} text-(--primary-color) border-(--primary-color)`}>
              WhatsApp
            </h4>
            <div className="p-2 bg-white rounded-2xl shadow-xl border border-gray-100 group cursor-help transition-transform hover:scale-105">
              <QRCodeCanvas 
                value={whatsappUrl} 
                size={100}
                level={"H"}
                includeMargin={true}
                fgColor="#008425" 
              />
            </div>
            <p className="text-[10px] font-bold text-gray-400 uppercase leading-tight">
              Scannez pour <br /> échanger avec nous
            </p>
          </div>
        </div>

        {/* --- ZONE DÉCORATIVE : BANDES DE VITESSE --- */}
        <div className="relative w-full h-5 mt-15 pointer-events-none">
          <div className="absolute bottom-15 left-0 w-full h-1 bg-(--secondary-color3) " />
          <div 
            className="absolute bottom-4 left-[-5%] w-[45%] h-9 -skew-x-35 transform"
            style={{ background: 'linear-gradient(90deg, var(--primary-color) 0%, var(--secondary-color2) 100%)', opacity: 50}}
          />
          <div className="absolute bottom-7 left-[35%] w-[15%] h-4 bg-(--secondary-color3) opacity-50 -skew-x-35 transform" />
          <div className="absolute bottom-12 right-[5%] w-32 h-1 bg-(--secondary-color2) opacity-20 -skew-x-35 transform" />
        </div>

        {/* --- SECTION BASSE  --- */}
        <div className="relative z-10 pt-3  -mt-8 pb-8  flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] font-black text-gray-400 ">
            ©{currentYear} BANGE BANK CAMEROUN . Tous droits réservés.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 bg-(--primary-color) rounded-full flex items-center justify-center text-white shadow-xl hover:-translate-y-2 transition-all cursor-pointer group active:scale-90"
          >
            <ChevronUp size={24} className="group-hover:scale-125 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
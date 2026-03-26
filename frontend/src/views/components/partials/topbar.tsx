import { Phone, Mail, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Topbar() {
  const [language, setLanguage] = useState("FR");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "FR" ? "EN" : "FR"));
  };

  return (
    <div className="hidden lg:block bg-linear-to-r from-(--secondary-color1) via-(--secondary-color2) to-(--secondary-color3) backdrop-blur-md text-white py-3 text-[14px] font-bold border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center tracking-tight">
        
        {/* Partie gauche */}
        <div className="flex items-center gap-6">
          <a
            href="tel:233421212"
            className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity"
          >
            <Phone size={14} />
            (+237) 693 377 700
          </a>

          <a
            href="mailto:contact@bangecmr.com"
            className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity"
          >
            <Mail size={14} />
            Info@bangecmr.com
          </a>
        </div>

        {/* Partie droite */}
        <div className="flex items-center gap-5 tracking-widest">
          <Link to="#">
            <span className="hover:text-green-200 cursor-pointer">
              Service Client !
            </span>
          </Link>

          <span className="h-4 w-px bg-white/20"></span>

          <Link to="/devenir-client">
            <span className="hover:text-green-200 cursor-pointer">
              Devenir Client ?
            </span>
          </Link>

          <span className="h-3 w-px bg-white/20"></span>

          {/* Switch langue  */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2 py-1 rounded-md cursor-pointer transition-all"
          >
            <Globe size={14} />
            {language}
          </button>

        </div>
      </div>
    </div>
  );
}
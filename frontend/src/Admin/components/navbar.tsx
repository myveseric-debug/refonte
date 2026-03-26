import { Link, useNavigate } from 'react-router-dom';
import { Bell, User, Menu, Search, LogOut, Settings, UserCircle, Sidebar } from 'lucide-react';
import { authService } from '../../api/auth';

interface Props {
  onMenuClick: () => void;
  onToggleSidebar: () => void;
  isCollapsed: boolean;
}

export default function AdminNavbar({ onMenuClick, onToggleSidebar, isCollapsed }: Props) {
  const navigate = useNavigate();
  
  // 1. RÉCUPÉRER L'UTILISATEUR CONNECTÉ
  const userJson = localStorage.getItem('bange_user');
  const user = userJson ? JSON.parse(userJson) : { name: "Admin", email: "" };

  // 2. LOGIQUE DE DÉCONNEXION
  const handleLogout = async () => {
    try {
      await authService.logout(); // Appelle l'API Laravel pour révoquer le token
      localStorage.removeItem('bange_user'); // Nettoie les infos user
      navigate('/admin/login'); // Redirige
    } catch (error) {
      console.error("Erreur lors de la déconnexion", error);
      // Même en cas d'erreur API, on force le nettoyage local
      localStorage.removeItem('bange_token');
      localStorage.removeItem('bange_user');
      navigate('/admin/login');
    }
  };

  return (
    <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40 transition-all font-sans">
      
      {/* --- CÔTÉ GAUCHE : TOGGLE & SEARCH --- */}
      <div className="flex items-center gap-6">
        <button 
          onClick={onToggleSidebar}
          className="hidden lg:flex w-10 h-10 items-center justify-center text-gray-400 hover:text-[--primary-color] hover:bg-green-50 rounded-xl transition-all cursor-pointer border-none"
        >
          <Sidebar size={20} className={`transition-transform duration-500 ${isCollapsed ? "rotate-180" : ""}`} />
        </button>

        <button onClick={onMenuClick} className="lg:hidden p-2 text-gray-500 rounded-xl">
          <Menu size={24} />
        </button>

        <div className="hidden md:flex items-center gap-3 bg-gray-50/50 px-4 py-2.5 rounded-2xl border border-gray-100 focus-within:ring-4 focus-within:ring-green-700/5 focus-within:bg-white transition-all">
          <Search size={18} className="text-gray-300" />
          <input type="text" placeholder="Recherche rapide..." className="bg-transparent border-none outline-none text-sm font-medium text-gray-600 w-64" />
        </div>
      </div>

      {/* --- CÔTÉ DROIT : NOTIFS & PROFIL --- */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative w-10 h-10 flex items-center justify-center text-gray-400 hover:bg-gray-50 rounded-xl transition-all cursor-pointer">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#862333] rounded-full border-2 border-white"></span>
        </button>

        {/* --- MENU PROFIL INTERACTIF --- */}
        <div className="relative group ml-2">
          <div className="flex items-center gap-4 pl-4 border-l border-gray-100 cursor-pointer py-2">
            <div className="text-right hidden sm:block">
              {/* AFFICHAGE DYNAMIQUE DU NOM */}
              <p className="text-[13px] font-narrow font-bold text-gray-900 leading-none uppercase tracking-tight">
                {user.name}
              </p>
              <p className="text-[9px] font-black text-[#862333] uppercase mt-1.5 tracking-widest">Administrateur</p>
            </div>
            <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-[--primary-color] shadow-lg border border-gray-100 relative overflow-hidden group-hover:border-[--primary-color]/30 transition-colors">
              <User size={24} />
            </div>
          </div>

          {/* --- LE DROPDOWN --- */}
          <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-50">
            <div className="w-56 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden p-2">
               
               <div className="px-4 py-3 border-b border-gray-50 mb-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Connecté en tant que</p>
                  <p className="text-[11px] font-bold text-gray-600 truncate">{user.email}</p>
               </div>
              <Link to="/admin/profil">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-gray-600 hover:bg-gray-50 hover:text-[--primary-color] rounded-xl transition-all cursor-pointer border-none bg-transparent">
                    <UserCircle size={18} /> Mon Profil
                </button>
              </Link>
              

               <button className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-gray-600 hover:bg-gray-50 hover:text-[--primary-color] rounded-xl transition-all cursor-pointer border-none bg-transparent">
                  <Settings size={18} /> Paramètres
               </button>

               <div className="h-px bg-gray-50 mx-2 my-2" />

               {/* BOUTON DÉCONNEXION CONNECTÉ À handleLogout */}
               <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-[#862333] hover:bg-red-50 rounded-xl transition-all cursor-pointer border-none bg-transparent"
               >
                  <LogOut size={18} /> 
                  <span>Déconnexion</span>
               </button>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown,  X } from 'lucide-react';
import { ADMIN_MENU, type AdminMenuItem } from '../../data/admin/menuData';

interface SidebarProps {
  isMobileOpen: boolean;
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
  onClose: () => void;
}

export default function AdminSidebar({ isMobileOpen, isCollapsed, setIsCollapsed, onClose }: SidebarProps) {
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  // --- CORRECTION DE L'ERREUR : Définition de la fonction ---
  const closeSidebar = () => {
    // On ne ferme physiquement la sidebar que si on est en mode mobile
    if (isMobileOpen) {
      onClose();
    }
  };

  // Logique d'auto-ouverture quand on clique sur un dossier alors que c'est réduit
  const handleParentClick = (item: AdminMenuItem) => {
    if (isCollapsed) {
      setIsCollapsed(false); // Réouverture forcée de la barre
      setOpenSubmenu(item.title); // Ouverture du sous-menu
    } else {
      setOpenSubmenu(openSubmenu === item.title ? null : item.title);
    }
  };

  const linkBaseStyle = `flex items-center rounded-2xl transition-all duration-300 font-narrow font-bold uppercase tracking-tight`;
  const activeStyle = "bg-white shadow-[0_10px_20px_-5px_rgba(0,132,37,0.3)] text-(--primary-color) border border-green-50";

  return (
    <>
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-100 lg:hidden" 
          />
        )}
      </AnimatePresence>

      <aside className={`
        fixed left-0 top-0 h-screen bg-white border-r border-gray-100 flex flex-col transition-all duration-300 ease-in-out z-110
        ${isMobileOpen ? "translate-x-0 w-72" : "-translate-x-full lg:translate-x-0"}
        ${isCollapsed ? "lg:w-20" : "lg:w-72"}
      `}>
        
        {/* LOGO AREA : Gestion du Logo dynamique */}
        <div className={`p-6 h-20 flex items-center border-b border-gray-50 ${isCollapsed ? "justify-center" : "justify-between"}`}>
          <div className="relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              {isCollapsed ? (
                <motion.img 
                  key="logo-mini"
                  initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  src="/images/logo.png" 
                  className="h-auto w-full object-contain"
                />
              ) : (
                <motion.img 
                  key="logo-full"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  src="/images/logo.png" 
                  className="h-15 w-auto object-contain"
                />
              )}
            </AnimatePresence>
          </div>
          {!isCollapsed && <button onClick={onClose} className="lg:hidden p-1 text-gray-400"><X size={24}/></button>}
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-2 mt-4 no-scrollbar">
          {ADMIN_MENU.map((item: AdminMenuItem) => {
            const Icon = item.icon;
            const hasSub = !!item.submenu;
            const isOpen = openSubmenu === item.title;

            return (
              <div key={item.title}>
                {hasSub ? (
                  <div className="space-y-1">
                    <button 
                      onClick={() => handleParentClick(item)}
                      className={`w-full ${linkBaseStyle} ${isCollapsed ? "justify-center h-12 w-12 mx-auto" : "px-4 py-4 justify-between"} ${
                        isOpen && !isCollapsed ? "text-(--primary-color) bg-green-50/50" : "text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      <div className={`flex items-center ${isCollapsed ? "" : "gap-4"}`}>
                        <Icon size={20} />
                        {!isCollapsed && <span className="text-[13px]">{item.title}</span>}
                      </div>
                      {!isCollapsed && <ChevronDown size={14} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />}
                    </button>

                    <AnimatePresence>
                      {isOpen && !isCollapsed && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="pl-12 space-y-1 overflow-hidden">
                          {item.submenu?.map(sub => (
                            <NavLink 
                              key={sub.title} 
                              to={sub.path} 
                              onClick={closeSidebar} // Appel de la fonction corrigée
                              className={({ isActive }) => `block py-2 text-[12px] font-bold ${isActive ? "text-(--primary-color)" : "text-gray-400 hover:text-gray-600"}`}
                            >
                              {sub.title}
                            </NavLink>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    to={item.path || "#"}
                    onClick={closeSidebar} // Appel de la fonction corrigée
                    className={({ isActive }) => `
                      ${linkBaseStyle} ${isCollapsed ? "justify-center h-12 w-12 mx-auto" : "px-4 py-4 gap-4"}
                      ${isActive ? activeStyle : "text-gray-500 hover:bg-gray-50 hover:text-(--primary-color)"}
                    `}
                    title={isCollapsed ? item.title : ""}
                  >
                    <Icon size={20} />
                    {!isCollapsed && <span className="text-[12px]">{item.title}</span>}
                  </NavLink>
                )}
              </div>
            );
          })}
        </nav>

       
      </aside>
    </>
  );
}
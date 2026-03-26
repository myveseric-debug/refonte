import { useState,useEffect } from 'react';
import { Outlet, useNavigation } from 'react-router-dom';
import AdminSidebar from '../components/sidebar';
import AdminNavbar from '../components/navbar';
import { AnimatePresence } from 'framer-motion';
import Loader from '../../views/components/partials/Loader';
let hasAppLoadedOnce = false;

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [initialLoading, setInitialLoading] = useState(!hasAppLoadedOnce);
  const navigation = useNavigation();

  useEffect(() => {
    if (hasAppLoadedOnce) return;

    const timer = setTimeout(() => {
      setInitialLoading(false);
      hasAppLoadedOnce = true;
    }, 1000); 

    return () => clearTimeout(timer);
  }, []);

  const isNavigating = navigation.state === "loading";

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-hidden">

      <AnimatePresence mode="wait">
        {(initialLoading || isNavigating) && <Loader />}
      </AnimatePresence>

      <AdminSidebar 
        isMobileOpen={mobileOpen} 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed}
        onClose={() => setMobileOpen(false)} 
      />

      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${isCollapsed ? "lg:ml-20" : "lg:ml-72"}`}>
        <AdminNavbar 
          onMenuClick={() => setMobileOpen(true)} 
          onToggleSidebar={() => setIsCollapsed(!isCollapsed)}
          isCollapsed={isCollapsed}
        />
        
        <main className="grow p-6 md:p-10 overflow-y-auto relative">
          <Outlet /> 
        </main>
      </div>
    </div>
  );
}
import { useState, useEffect } from "react";
import { Outlet, useNavigation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./views/components/partials/navbar";
import Footer from "./views/components/partials/footer";
import ScrollToTop from "./views/components/partials/ScrollToTop";
import Loader from "./views/components/partials/Loader"; 
import FloatingDock from "./views/components/partials/FloatingDock";

let hasAppLoadedOnce = false;

export default function Layout() {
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
    <div className="relative min-h-screen bg-white antialiased selection:bg-(--primary-color)/10 selection:text-(--secondary-color2)">
      
      {/* SYSTÈME DE CHARGEMENT */}
      <AnimatePresence mode="wait">
        {(initialLoading || isNavigating) && <Loader />}
      </AnimatePresence>

      <ScrollToTop />

      <div
        className={`flex flex-col min-h-screen transition-opacity duration-700 ${
          initialLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Navbar />

        <main className="grow">
          <Outlet />
        </main>

        <FloatingDock />

        <Footer />
      </div>
    </div>
  );
}
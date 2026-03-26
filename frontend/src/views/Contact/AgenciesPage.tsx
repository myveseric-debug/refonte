import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Building2, ChevronRight, Clock, Phone, Mail } from 'lucide-react';

import PageHero from '../components/partials/PageHero';
import { type HeroSlide } from '../../data/users/herodata'; 
import { bannerService } from '../../api/banner';
import { agenceService } from '../../api/agence';
import { type Agence } from '../../data/users/about/agenciesData';
import Loader from '../components/partials/Loader';

import { MapContainer, TileLayer, Marker, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// --- CONFIGURATION DES ICÔNES ---
const defaultIcon = new L.Icon({
  iconUrl: '/images/logo.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
});

const activeIcon = new L.Icon({
  iconUrl: '/images/logomap.png',
  iconSize: [50, 50],
  iconAnchor: [25, 50],
  popupAnchor: [0, -50],
});

// --- COMPOSANT RECENTER (Correction ESLint dependency) ---
function Recenter({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], 15, { animate: true });
  }, [lat, lng, map]);
  return null;
}

export default function AgenciesPage() {
  const API_URL = "http://localhost:8000"; 

  const [banners, setBanners] = useState<HeroSlide[]>([]);
  const [agences, setAgences] = useState<Agence[]>([]);
  const [selectedAgence, setSelectedAgence] = useState<Agence | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      bannerService.getAll(),
      agenceService.getAll()
    ])
      .then(([bannersData, agencesData]) => {
        const data = Array.isArray(agencesData) ? agencesData : (agencesData.agences || []);
        const active = data.filter((a: Agence) => a.status === 'actif');

        setBanners(bannersData);
        setAgences(active);
        if (active.length > 0) setSelectedAgence(active[0]);
        setTimeout(()=>setLoading(false),1);
      })
      .catch((err) => {
        console.error("Erreur chargement:", err);
        setLoading(false);
      });
  }, []);

  const filteredAgences = agences.filter(a =>
    (filter === "all" || a.type === filter) &&
    (
      a.nom.toLowerCase().includes(search.toLowerCase()) ||
      a.ville.toLowerCase().includes(search.toLowerCase())
    )
  );

  const pageData = banners.find(b => b.page === 'agence');

  if (loading) return <Loader />;

  return (
    <div className="bg-[#F8FAFC] pb-20 font-sans">

      {/* HERO */}
      <PageHero 
        title={pageData?.titre || "Nos Agences"}
        subtitle={pageData?.soustitre || "Proximité & Accessibilité"}
        description={pageData?.description || "Trouvez le point de service le plus proche."}
        currentPage="Agences"
        backgroundImage={pageData ? `${API_URL}${pageData.image}` : ""}
      />

      <main className="max-w-350 mx-auto px-6 -mt-10 space-y-10 relative z-30">

        {/* SEARCH + FILTER */}
        <div className="bg-white p-6  shadow-xl border border-white flex flex-col gap-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-600 transition-colors" />
            <input
              type="text"
              placeholder="Rechercher une ville, un quartier..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 outline-none focus:ring-2 focus:ring-green-600/10 focus:bg-white transition-all font-medium"
            />
          </div>

          <div className="flex gap-3 flex-wrap">
            {["all", "agence", "gab", "cash-deposit"].map(t => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  filter === t ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {t === "all" ? "Tous les points" : t.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-12 gap-8">

          {/* LISTE DES AGENCES (GAUCHE) */}
          <div className="lg:col-span-4 max-h-150 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {filteredAgences.map(a => (
              <motion.div
                key={a.id}
                whileHover={{ x: 5 }}
                onClick={() => setSelectedAgence(a)}
                className={`p-5 rounded-xl cursor-pointer border-2 transition-all flex items-center justify-between group ${
                  selectedAgence?.id === a.id
                    ? 'border-green-600 bg-white shadow-lg'
                    : 'border-transparent bg-white hover:border-green-200 shadow-sm'
                }`}
              >
                <div>
                    <h3 className={`font-black uppercase italic text-sm ${selectedAgence?.id === a.id ? 'text-green-700' : 'text-slate-800'}`}>{a.nom}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{a.ville}</p>
                </div>
                <ChevronRight size={18} className={selectedAgence?.id === a.id ? 'text-green-600' : 'text-slate-200'} />
              </motion.div>
            ))}
          </div>

          {/* MAP + OVERLAY (DROITE) */}
          <div className="lg:col-span-8 sticky top-24 h-150 rounded-xl overflow-hidden shadow-2xl border-4 border-white">
            {selectedAgence && (
              <MapContainer
                center={[selectedAgence.lat, selectedAgence.lng]}
                zoom={14}
                className="h-full w-full z-0"
                scrollWheelZoom={false}
              >
                {/* --- TUILES GOOGLE MAPS --- */}
                <TileLayer 
                    url="https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
                    subdomains={['mt0', 'mt1', 'mt2', 'mt3']}
                    attribution="&copy; Google Maps"
                />

                {filteredAgences.map(a => (
                  <Marker
                    key={a.id}
                    position={[a.lat, a.lng]}
                    icon={a.id === selectedAgence.id ? activeIcon : defaultIcon}
                  >
                    {/* Tooltip géré de façon déclarative */}
                    <Tooltip direction="top" offset={[0, -30]} opacity={1} className="bange-tooltip">
                        <div className="p-1">
                            <strong className="text-green-700 uppercase  text-sm">{a.nom}</strong>
                            <p className="text-[10px] text-slate-500 font-bold m-0 uppercase">{a.adresse}</p>
                            <p className="text-[10px] text-slate-500 font-bold m-0 uppercase">{a.telephone}</p>
                        </div>
                    </Tooltip>
                  </Marker>
                ))}

                <Recenter lat={selectedAgence.lat} lng={selectedAgence.lng} />
              </MapContainer>
            )}

            {/* INFO OVERLAY (S'affiche par dessus la carte) */}
            <AnimatePresence>
                {selectedAgence && (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl w-75 z-1000 border border-white"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center text-white">
                            <Building2 size={20} />
                        </div>
                        <div>
                            <h3 className="font-black text-green-800 uppercase italic text-sm leading-tight">{selectedAgence.nom}</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{selectedAgence.ville}</p>
                        </div>
                    </div>

                    <div className="space-y-3 mb-6">
                        <div className="flex gap-3">
                            <MapPin size={14} className="text-green-600 shrink-0 mt-0.5" />
                            <p className="text-xs font-bold text-slate-600 italic">{selectedAgence.adresse}</p>
                        </div>
                        <div className="flex gap-3">
                            <Phone size={14} className="text-green-600 shrink-0 mt-0.5" />
                            <p className="text-xs font-bold text-slate-600 italic">{selectedAgence.telephone}</p>
                        </div>
                        <div className="flex gap-3">
                            <Mail size={14} className="text-green-600 shrink-0 mt-0.5" />
                            <p className="text-xs font-bold text-slate-600 italic">{selectedAgence.email}</p>
                        </div>
                        <div className="flex gap-3">
                            <Clock size={14} className="text-green-600 shrink-0 mt-0.5" />
                            <p className="text-[11px] font-bold text-slate-500">Lun-Ven: 08h-17h / Sam: 10h-16h</p>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <a href={`tel:${selectedAgence.telephone}`} className="flex-1 bg-green-600 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-center shadow-lg shadow-green-200">
                            Appeler
                        </a>
                        <a href={`https://www.google.com/maps/dir/?api=1&destination=${selectedAgence.lat},${selectedAgence.lng}`} target="_blank" rel="noreferrer" className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-center shadow-lg">
                            Itinéraire
                        </a>
                    </div>
                </motion.div>
                )}
            </AnimatePresence>
          </div>

        </div>
      </main>

      <style>{`
        .bange-tooltip {
          background: white !important;
          border-radius: 12px !important;
          border: none !important;
          box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important;
          padding: 8px 12px !important;
        }
        .leaflet-container { font-family: inherit; }
      `}</style>
    </div>
  );
}
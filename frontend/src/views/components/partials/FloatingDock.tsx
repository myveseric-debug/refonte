import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, UserPlus, PhoneCall, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface DockItem {
  id: number;
  title: string;
  icon: LucideIcon;
  path: string;
  color: string;
}

const DOCK_ITEMS: DockItem[] = [
  { id: 0, title: "Nos Agences", icon: MapPin, path: "/agences", color: "#2A8A42" },
  { id: 1, title: "Ouvrir un compte", icon: UserPlus, path: "/devenir-client", color: "#2A8A42" },
  { id: 2, title: "Nous contacter", icon: PhoneCall, path: "/contact", color: "#862333" },
];

export default function FloatingDock() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextItem = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % DOCK_ITEMS.length);
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(nextItem, 5000);
    return () => clearInterval(timer);
  }, [nextItem, isHovered]);

  return (
    <>
      {/* ================= DESKTOP ================= */}
      <div
        className="
          hidden md:flex
          fixed
          top-1/2
          right-6
          -translate-y-1/2
          flex-col
          items-end
          gap-3
          z-30
          w-fit
          pointer-events-auto
        "
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {DOCK_ITEMS.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeIndex === index;

          return (
            <Link key={item.id} to={item.path} className="outline-none">
              <motion.div
                animate={{
                  paddingRight: isActive ? "1rem" : "0.6rem",
                  paddingLeft: "0.6rem",
                  scale: isActive ? 1.05 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 28,
                }}
                className="
                  h-10
                  flex
                  items-center
                  bg-white/95
                  backdrop-blur-md
                  rounded-xl
                  shadow-lg
                  border border-gray-100
                  cursor-pointer
                  overflow-hidden
                "
              >
                {/* Icon */}
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  <Icon size={18} style={{ color: item.color }} strokeWidth={2.5} />
                </div>

                {/* Animated Text */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.span
                      initial={{ width: 0, opacity: 0, x: -10 }}
                      animate={{ width: "auto", opacity: 1, x: 0 }}
                      exit={{
                        width: 0,
                        opacity: 0,
                        x: -5,
                        transition: { duration: 0.2 },
                      }}
                      transition={{
                        duration: 0.35,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="ml-2 text-xs font-semibold whitespace-nowrap overflow-hidden"
                      style={{ color: item.color }}
                    >
                      {item.title}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* ================= MOBILE ================= */}
      <div className="md:hidden fixed bottom-5 right-5 z-30">
        <Link
          to={DOCK_ITEMS[1].path}
          className="
            h-12 w-12
            flex
            items-center
            justify-center
            rounded-full
            bg-(--primary-color)
            text-white
            shadow-2xl
            active:scale-95
            transition
          "
        >
          <UserPlus size={22} />
        </Link>
      </div>
    </>
  );
}
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoreVertical, Eye, Edit, Trash2 } from "lucide-react";

interface ActionMenuProps {
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ActionMenu({ onView, onEdit, onDelete }: ActionMenuProps) {

  const [isOpen, setIsOpen] = useState(false);
  const [direction, setDirection] = useState<"up" | "down">("down");
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => {

    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();

    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    const menuHeight = 170;

    const openUp = spaceBelow < menuHeight && spaceAbove > spaceBelow;

    setDirection(openUp ? "up" : "down");

    setPosition({
      top: openUp ? rect.top - 10 : rect.bottom + 10,
      left: rect.right - 190
    });

    setIsOpen(prev => !prev);
  };

  // fermer clic extérieur
  useEffect(() => {

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !buttonRef.current?.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);

  }, []);

  // fermer scroll
  useEffect(() => {

    const handleScroll = () => setIsOpen(false);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <>
      {/* BOUTON */}
      <button
        ref={buttonRef}
        onClick={handleOpen}
        className={`p-2 rounded-xl transition-all cursor-pointer ${
          isOpen
            ? "bg-(--primary-color) text-white shadow-lg"
            : "text-gray-400 hover:bg-gray-100"
        }`}
      >
        <MoreVertical size={20} />
      </button>

      {/* MENU FIXED */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, scale: 0.95, y: direction === "down" ? 8 : -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            style={{
              position: "fixed",
              top: direction === "down" ? position.top : position.top - 170,
              left: position.left,
              zIndex: 9999
            }}
            className="w-48 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="p-2 space-y-1">

              <button
                onClick={() => {
                  onView();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-gray-600 hover:bg-green-50 hover:text-(--primary-color) rounded-xl transition-colors"
              >
                <Eye size={16} />
                Voir les détails
              </button>

              <button
                onClick={() => {
                  onEdit();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-colors"
              >
                <Edit size={16} />
                Modifier
              </button>

              <div className="h-px bg-gray-100 my-1"></div>

              <button
                onClick={() => {
                  onDelete();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              >
                <Trash2 size={16} />
                Supprimer
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
import { LayoutDashboard,  Users,  Landmark, type LucideIcon, Megaphone, WorkflowIcon, Newspaper, FileQuestion, Building,   Contact, Image, NewspaperIcon } from 'lucide-react';

export interface AdminMenuItem {
  title: string;
  icon: LucideIcon;
  path?: string;
  submenu?: { title: string; path: string }[];
}

export const ADMIN_MENU: AdminMenuItem[] = [
  { title: "Tableau de bord", icon: LayoutDashboard, path: "/admin" },
  {
    title: "Produits & Offres",
    icon: Landmark,
    submenu: [
      {title: " Cartes Bancaire ", path: "/admin/cartes"},
      {title: "produits", path: "/admin/produits" },
      {title: "Packages", path: "/admin/packs" },
    ]
  },
  {
    title: "Gestion  partenaires",
    icon: Contact,
    submenu: [
      { title: "Categorie", path: "/admin/categorie_partenaire" },
      { title: "Partenaires ", path: "/admin/partenaires" },
    ]
  },
  { title: "Gestion des Agences",icon: Building,path:"/admin/agences"},
  { title: "Gestion Des Carrières", icon: WorkflowIcon,path:"/admin/carrieres"},
  { title: "Gouvernance", icon: Users, path: "/admin/gouvernance" },
  { title: "Actualités", icon: Newspaper, path: "/admin/actualites" },
  { title: "Gestion des PUB", icon: Megaphone, path: "/admin/publicites" },
  { title: "FAQ", icon: FileQuestion, path: "/admin/faq" },
  { title: "Bannières", icon: Image, path: "/admin/bannieres" },
  { title: "Newsletter", icon: NewspaperIcon, path: "/admin/newsletter" },

];
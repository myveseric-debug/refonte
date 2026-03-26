import { Briefcase, Heart, GraduationCap, UserCheck, type LucideIcon } from 'lucide-react';


//Package
export interface Package {
  id: string;
  name: string;
  target: string;
  icon: LucideIcon;
  color: string;
  price?: string;
  features: string[];
  description: string;
}

export interface Pack{
  id: number;
  nom: string;
  type_client: "PARTICULIER" | "ENTREPRISE";
  profil: string;
  description: string;
  conditions: string;
  status: string;
  produits?: Produit[];
  created_at:string;
}

export interface Produit{
  id:number;
  nom:string;
  type: "COMPTE" | "CARTE"|"SERVICE";
  description?: string;
  status: string; 
  created_at:string;
}

export interface PackProduit{
  id: number;
  pack_id: number;
  produit_id: number;
  pack?: Pack;
  produit?: Produit;
}



export const PACKAGES_DATA: Package[] = [
  {
    id: "pack-basique",
    name: "Pack Basique",
    target: "Salariés",
    icon: Briefcase,
    color: "green",
    description: "L'essentiel pour gérer votre salaire et vos opérations courantes en toute simplicité.",
    features: ["Compte Courant", "Compte d'Épargne", "Carte GIMAC Classic", "Bange Alert (SMS)"]
  },
  {
    id: "pack-maestro",
    name: "Pack Maestro",
    target: "Salariés Premium",
    icon: UserCheck,
    color: "burgundy",
    price: "Premium",
    description: "Le package haut de gamme pour une liberté totale et des plafonds de retrait élevés.",
    features: ["Compte Courant & Épargne", "Carte GIMAC Platinum", "Découvert autorisé (max 1M)", "Bange Online Business"]
  },
  {
    id: "pack-pensionnaire",
    name: "Pack Pensionnaire",
    target: "Retraités",
    icon: Heart,
    color: "green",
    description: "Profitez de votre retraite en toute sérénité avec une gestion simplifiée de votre pension.",
    features: ["Compte Courant", "Compte d'Épargne", "Carte GIMAC Classic", "Assistance dédiée"]
  },
  {
    id: "pack-jeunes",
    name: "Pack Jeunes",
    target: "Étudiants",
    icon: GraduationCap,
    color: "green",
    description: "Un pack agile et économique pour accompagner les étudiants dans leur autonomie financière.",
    features: ["Compte Courant", "Web Banking", "Carte de retrait GIMAC", "Frais réduits"]
  },
  {
    id: "pack-liberal",
    name: "Pack Libéral",
    target: "Non-Salariés",
    icon: Briefcase,
    color: "burgundy",
    description: "Conçu pour les professions libérales et indépendants ayant besoin de flexibilité.",
    features: ["Compte Courant", "Carte GIMAC Business", "Web Banking Pro", "Suivi de trésorerie"]
  }
];